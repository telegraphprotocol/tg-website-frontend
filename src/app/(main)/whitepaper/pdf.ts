// One authoritative PDF holds the Whitepaper (from p. 4) and the Protocol Specification (from p. 16).
export const PUBLICATION_PDF =
  "/Telegraph%20Whitepaper%20%26%20Specification%20V2.2.pdf";

export const pdfAt = (page: number) => `${PUBLICATION_PDF}#page=${page}`;
