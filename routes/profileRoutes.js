const express = require('express');
const router = express.Router();
const ProfileController = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

router.get('/', ProfileController.getAllProfiles);
router.get('/:id', ProfileController.getProfileById);
router.post('/', validateProfile, ProfileController.createProfile);
router.put('/:id', validateProfile, ProfileController.updateProfile);
router.delete('/:id', ProfileController.deleteProfile);

module.exports = router;