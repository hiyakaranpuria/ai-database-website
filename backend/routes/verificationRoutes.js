import express from 'express';
import User from '../models/User.js';
import { sendOTP } from '../services/emailService.js';

const router = express.Router();

/**
 * @desc    Generate and send OTP
 * @route   POST /api/verification/send-otp
 * @access  Public
 */
router.post('/send-otp', async (req, res) => {
    try {
        const { identityKey } = req.body;

        // Check if key exists
        const user = await User.findOne({ identityKey });
        if (!user) {
            return res.status(404).json({ success: false, message: 'Invalid identity key' });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Save to database (expires in 10 minutes)
        user.otp = otp;
        user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
        await user.save();

        // Send email
        const result = await sendOTP(user.email, otp);

        if (result.success) {
            return res.json({
                success: true,
                message: 'A verification code has been sent to your registered email'
            });
        } else {
            return res.status(500).json({
                success: false,
                message: 'Failed to send verification email. Please check your configuration.',
                error: result.error
            });
        }

    } catch (error) {
        console.error('OTP send error:', error);
        res.status(500).json({ success: false, message: 'Server error while sending OTP' });
    }
});

/**
 * @desc    Verify OTP for Docker/Container access
 * @route   POST /api/verification/verify-otp
 * @access  Public
 */
router.post('/verify-otp', async (req, res) => {
    try {
        const { identityKey, otp } = req.body;

        if (!otp) {
            return res.status(400).json({ success: false, message: 'Please provide the OTP code' });
        }

        const user = await User.findOne({ identityKey });
        if (!user) {
            return res.status(404).json({ success: false, message: 'Invalid identity key' });
        }

        // Check if OTP is present and not expired
        if (!user.otp || !user.otpExpiresAt || new Date() > user.otpExpiresAt) {
            return res.status(400).json({
                success: false,
                message: 'OTP has expired or has not been requested. Please request a new one.'
            });
        }

        // Verify the code
        if (user.otp !== otp) {
            return res.status(400).json({
                success: false,
                message: 'Invalid verification code'
            });
        }

        // Mark as verified for Docker
        user.dockerVerified = true;
        user.otp = null;
        user.otpExpiresAt = null;
        await user.save();

        return res.json({
            success: true,
            message: 'Email verified successfully! You can now access the MongoAssist container.'
        });

    } catch (error) {
        console.error('OTP verification error:', error);
        res.status(500).json({ success: false, message: 'Server error during OTP verification' });
    }
});

// @desc    Verify if identity key exists
// @route   POST /api/verification/verify-key
// @access  Public
router.post('/verify-key', async (req, res) => {
    try {
        const { identityKey } = req.body;

        // Validation
        if (!identityKey) {
            return res.status(400).json({
                success: false,
                message: 'Please provide an identity key'
            });
        }

        // Find user with this key
        const user = await User.findOne({ identityKey });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Invalid identity key'
            });
        }

        // Return masked email (y***@gmail.com)
        const emailParts = user.email.split('@');
        const localPart = emailParts[0];
        const domainPart = emailParts[1];
        const maskedEmail = localPart[0] + '***@' + domainPart;

        return res.json({
            success: true,
            email: maskedEmail,
            userId: user._id
        });

    } catch (error) {
        console.error('Verification error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during key verification',
            error: error.message
        });
    }
});

export default router;
