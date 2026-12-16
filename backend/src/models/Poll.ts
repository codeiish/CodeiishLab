import mongoose, { Document, Model, Schema } from "mongoose";

export interface IPollOption {
  _id: mongoose.Types.ObjectId;
  text: string;
  voterIds: mongoose.Types.ObjectId[];
}

export interface IPoll extends Document {
  _id: mongoose.Types.ObjectId;
  question: string;
  options: IPollOption[];
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PollOptionSchema = new Schema<IPollOption>(
  {
    text: { type: String, required: true, trim: true, maxlength: 140 },
    voterIds: { type: [Schema.Types.ObjectId], ref: "User", default: [] },
  },
  { _id: true },
);

const PollSchema = new Schema<IPoll>(
  {
    question: { type: String, required: true, trim: true, maxlength: 200 },
    options: {
      type: [PollOptionSchema],
      validate: (v: unknown[]) => Array.isArray(v) && v.length >= 2 && v.length <= 6,
    },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

PollSchema.index({ active: 1, createdAt: -1 });

export const Poll: Model<IPoll> = mongoose.models.Poll ?? mongoose.model<IPoll>("Poll", PollSchema);
