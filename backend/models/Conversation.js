import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    participants: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User"
        }
      ],
      required: true,
      validate: {
        validator: function (value) {
          return (
            value.length === 2 &&
            new Set(value.map(id => id.toString())).size === 2
          );
        },
        message: "A conversation must have exactly two different participants"
      }
    },

    companies: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Company"
        }
      ],
      required: true,
      validate: {
        validator: function (value) {
          return (
            value.length === 2 &&
            new Set(value.map(id => id.toString())).size === 2
          );
        },
        message: "A conversation must have exactly two different companies"
      }
    },

    lastMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
      default: null
    }
  },
  {
    timestamps: true
  }
);

conversationSchema.index({ participants: 1, updatedAt: -1 });

const Conversation = mongoose.model(
  "Conversation",
  conversationSchema
);

export default Conversation;