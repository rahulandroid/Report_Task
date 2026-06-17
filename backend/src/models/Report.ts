import { Schema, model, Document, Types } from "mongoose";

export interface IAttachment {
  _id: Types.ObjectId;
  url: string;
  receivedAt: Date;
}

export interface IReport extends Document {
  agentName: string;
  location: string;
  status: "draft" | "submitted";
  startedAt: Date;
  submittedAt: Date | null;
  attachments: IAttachment[];
}

const attachmentSchema = new Schema<IAttachment>(
  {
    url: { type: String, required: true },
    receivedAt: { type: Date, required: true },
  },
  { _id: true }
);

const reportSchema = new Schema<IReport>(
  {
    agentName: { type: String, required: true },
    location: { type: String, required: true },
    status: {
      type: String,
      enum: ["draft", "submitted"],
      default: "draft",
    },
    startedAt: { type: Date, default: () => new Date() },
    submittedAt: { type: Date, default: null },
    attachments: { type: [attachmentSchema], default: [] },
    deleted: { type: Boolean, default: false },
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        const { _id, __v, attachments, ...rest } = ret;
        return {
          id: _id.toString(),
          ...rest,
          attachments: (attachments ?? []).map(
            (attachment: IAttachment & { _id: Types.ObjectId }) => ({
              id: attachment._id.toString(),
              url: attachment.url,
              receivedAt: attachment.receivedAt,
            })
          ),
        };
      },
    },
  }
);

export const Report = model<IReport>("Report", reportSchema);
