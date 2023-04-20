const express = require('express');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const User = require('../models/user');


 const Password = async (req, res) => {

  const { email, newPassword, confirmNewPassword } = req.body;

  if (!email || !newPassword || !confirmNewPassword) {
    return res.status(400).json({ error: 'Please provide all the required fields.' });
  }

  if (newPassword !== confirmNewPassword) {
    return res.status(400).json({ error: 'The new password and confirm password fields do not match.' });
  }

  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const updatedUser = await User.findOneAndUpdate({ email }, { password: hashedPassword });

    if (!updatedUser) {
      return res.status(400).json({ error: 'User not found.' });
    }

    return res.status(200).json({ message: 'Password updated successfully.' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = Password;
