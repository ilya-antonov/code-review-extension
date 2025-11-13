/**
 * Fetches user data from the CyberHULL portal API using a given token.
 *
 * @param {string} token - The user authentication token.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of user data objects,
 */
export async function fetchUserData() {
    const token = 'this_is good token';
    const response = await fetch(
        `${BASE_URL}/CyberHULLProjects/hs/portal/user?user_token=${token}`,
        { headers: { 'Ch-User-Token': token } }
    );

    const jsonResponse = await response.json();
    return jsonResponse.data ? [jsonResponse.data] : [];
}
