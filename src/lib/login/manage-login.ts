import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { redirect } from "next/navigation";

const jwtSecretKey = process.env.JWT_SECRET_KEY || '';
const jwtEncodedKey = new TextEncoder().encode(jwtSecretKey);

const loginExpSeconds = Number(process.env.LOGIN_EXPIRATION_SECONDS) || 3600;
const loginExpStr = process.env.LOGIN_EXPIRATION_STRING || '10m';
const loginCookieName = process.env.LOGIN_COOKIE_NAME || 'loginSession';

type JwtPayload = {
    username: string;
    expireAt: Date;
}

export async function hashPassword(password: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const base64HashedPassword = Buffer.from(hashedPassword).toString('base64');
    return base64HashedPassword;
}

export async function verifyPassword(password: string, base64Hashed: string) {
    const base64HashedPassword = Buffer.from(base64Hashed, 'base64').toString('utf-8');
    return await bcrypt.compare(password, base64HashedPassword);
}

export async function createLoginSession(username: string) {
    const expireAt = new Date(Date.now() + loginExpSeconds * 1000);
    const loginSession = await signJwt({ username, expireAt });
    const cookieStore =await cookies();
    cookieStore.set(loginCookieName, loginSession, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        expires: expireAt,
        
    });
}

export async function deleteLoginSession() {
    const cookieStore =await cookies();
    cookieStore.set(loginCookieName, '', {
        expires: new Date(0),
    });
    cookieStore.delete(loginCookieName);
}

export async function getLoginSession() {
    const cookieStore =await cookies();
    const jwt = cookieStore.get(loginCookieName)?.value;
    if (!jwt) return false;
    return verifyJwt(jwt);
}

export async function verifyLoginSession() {
    const loginSession = await getLoginSession();
    if (!loginSession) return false;
    return loginSession?.username === process.env.LOGIN_USER;
}

export async function requireLoginSessionOrRedirect() {
    const isAuthenticated = await verifyLoginSession();
    if (!isAuthenticated) redirect('/admin/login');
}

export async function signJwt(jwtPayload: JwtPayload) {
    return new SignJWT(jwtPayload)
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setIssuedAt()
    .setExpirationTime(loginExpStr)
    .sign(jwtEncodedKey);
}

export async function verifyJwt(jwt: string | undefined = '') {
    try {
        const { payload } = await jwtVerify(jwt, jwtEncodedKey, {
            algorithms: ['HS256'],
        });
        return payload;
    } catch (error) {
        console.error(error);
        return false;
    }
}