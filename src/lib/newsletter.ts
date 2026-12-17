// The launch list, kept in Loops. Fill LOOPS_FORM_ID (the id in the form's endpoint,
// https://app.loops.so/api/newsletter-form/<id>) and the box at the middle and the end of every
// post becomes an email form; while it is empty the box links to the home page instead.
// Each sign-up carries the language of the page and the post it came from as contact properties.
export const LOOPS_FORM_ID = "";

export const signupURL = LOOPS_FORM_ID ? `https://app.loops.so/api/newsletter-form/${LOOPS_FORM_ID}` : undefined;
