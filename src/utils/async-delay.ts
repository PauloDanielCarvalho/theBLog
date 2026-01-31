import { logColor } from "./log-color";

export async function asyncDelay(milliseconds: number = 0, verbose: boolean = false) {
    if (milliseconds <= 0) return;
    
    if (verbose) {
        logColor('Waiting for', milliseconds, 'milliseconds');
    }
    await new Promise(resolve => setTimeout(resolve, milliseconds));
}