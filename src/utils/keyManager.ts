// Must depend only on the arguments: a shared Map of random keys would grow forever on the server
export const getStableKey = (componentId: string, identifier: string): string =>
    `${componentId}|${identifier}`;
