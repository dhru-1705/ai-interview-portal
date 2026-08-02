import mongoose from 'mongoose';

const ProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  photoUrl: { type: String, default: '' },
  experience: { type: Number, default: 0 },
  preferredRole: { type: String, default: '' },
  skills: [{ type: String }],
  resumeUrl: { type: String, default: '' }
});

export const Profile = mongoose.model('Profile', ProfileSchema);
