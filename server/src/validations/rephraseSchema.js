// TODO: Add more sophisticated validation rules
// TODO: Add custom validation for text length limits
// TODO: Add validation for text content (e.g., no malicious content)

export const rephraseSchema = {
  type: "object",
  properties: {
    text: { 
      type: "string", 
      minLength: 1,
      maxLength: 10000 // TODO: Make this configurable
    },
    // TODO: Add optional parameters for customization
    // style: { type: "string", enum: ["formal", "casual", "academic"] },
    // tone: { type: "string", enum: ["professional", "friendly", "neutral"] }
  },
  required: ["text"],
  additionalProperties: false
};

export const polishSchema = {
  type: "object",
  properties: {
    text: { 
      type: "string", 
      minLength: 1,
      maxLength: 10000
    },
    // TODO: Add grammar and style preferences
    // focus: { type: "string", enum: ["grammar", "style", "clarity", "all"] }
  },
  required: ["text"],
  additionalProperties: false
};

export const shortenSchema = {
  type: "object",
  properties: {
    text: { 
      type: "string", 
      minLength: 1,
      maxLength: 10000
    },
    // TODO: Add target length or percentage
    // targetLength: { type: "number", minimum: 10 },
    // preserveKeyInfo: { type: "boolean", default: true }
  },
  required: ["text"],
  additionalProperties: false
};

export const elaborateSchema = {
  type: "object",
  properties: {
    text: { 
      type: "string", 
      minLength: 1,
      maxLength: 10000
    },
    // TODO: Add elaboration preferences
    // detail: { type: "string", enum: ["light", "moderate", "extensive"] },
    // includeExamples: { type: "boolean", default: false }
  },
  required: ["text"],
  additionalProperties: false
};

// TODO: Add common validation schemas
export const commonSchemas = {
  // Add reusable validation patterns here
  textInput: {
    type: "string",
    minLength: 1,
    maxLength: 10000,
    pattern: "^[\\s\\S]*$" // Allow any characters including newlines
  }
};
