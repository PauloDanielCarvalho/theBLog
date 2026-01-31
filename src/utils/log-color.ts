// Códigos ANSI para cores no terminal
const ANSI_CODES = {
    reset: '\x1b[0m',
    bgGreen: '\x1b[42m',
    whiteBright: '\x1b[97m',
};

export function logColor(...msg: (string | number)[]) {
    const styledMsg = msg
        .map((message) => `${ANSI_CODES.bgGreen}${ANSI_CODES.whiteBright}${message}${ANSI_CODES.reset}`)
        .join(' ');
    console.log(styledMsg);
}