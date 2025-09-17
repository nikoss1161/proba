
// FIX: Import all necessary option types from the corrected types.ts.
import type { FeetOption, PantsOption, SkinColorOption, PoseOption } from './types';

export const FEET_OPTIONS: FeetOption[] = [
  {
    id: 'female',
    label: 'Female',
    description: 'adult female feet',
  },
  {
    id: 'male',
    label: 'Male',
    description: 'adult male feet',
  },
  {
    id: 'child',
    label: 'Child',
    description: "a child's feet",
  },
  {
    id: 'athletic',
    label: 'Athletic',
    description: 'athletic, well-defined adult feet',
  },
];

export const PANTS_OPTIONS: PantsOption[] = [
    { id: 'short', label: 'Shorts', description: 'wearing shorts that end above the knee' },
    { id: 'long', label: 'Pants', description: 'wearing long pants' },
];

export const SKIN_COLOR_OPTIONS: SkinColorOption[] = [
    { id: 'light', label: 'Light', description: 'light skin tone' },
    { id: 'tan', label: 'Tan', description: 'tan skin tone' },
    { id: 'brown', label: 'Brown', description: 'brown skin tone' },
    { id: 'dark', label: 'Dark', description: 'dark skin tone' },
];

// FIX: Added POSE_OPTIONS which was missing from this file and previously located in the wrong file.
export const POSE_OPTIONS: PoseOption[] = [
  {
    id: 'walking',
    label: 'Walking',
    description: 'A dynamic walking motion, one foot forward, capturing the shoe in mid-stride.',
  },
  {
    id: 'standing',
    label: 'Standing',
    description: 'A relaxed standing pose, feet shoulder-width apart, one foot angled slightly outward to show the inner side of the shoe.',
  },
  {
    id: 'foot_raised',
    label: 'Resting Foot',
    description: 'One foot resting on a slightly elevated surface like a single stair or a small block, providing a clear view of the shoe\'s sole and side.',
  },
  {
    id: 'low_angle_step',
    label: 'Low Angle',
    description: 'A view from a slightly low angle as the model takes a step forward, emphasizing the shoe\'s design.',
  },
  {
    id: 'sitting',
    label: 'Sitting',
    description: 'The model is sitting on a minimalist stool or bench, with one leg crossed over the other, showing the shoe from a different perspective.',
  },
  {
    id: 'one_foot_forward',
    label: 'Showcase',
    description: 'A simple, elegant standing pose with one foot placed directly in front of the other, as if on a line, showcasing the shoe\'s silhouette.',
  }
];
