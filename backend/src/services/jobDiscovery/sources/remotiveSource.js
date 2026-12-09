const REMOTIVE_API_URL = 'https://remotive.com/api/remote-jobs';

async function fetchRemotiveJobs(filters = {}) {
    const url = new URL(REMOTIVE_API_URL);
    const searchParams = new URLSearchParams();

    if (filters.search !== undefined && filters.search !== null) {
        searchParams.set('search', filters.search);
    }
    if (filters.category !== undefined && filters.category !== null) {
        searchParams.set('category', filters.category);
    }
    if (filters.company_name !== undefined && filters.company_name !== null) {
        searchParams.set('company_name', filters.company_name);
    }
    if (filters.limit !== undefined && filters.limit !== null) {
        searchParams.set('limit', filters.limit);
    }

    url.search = searchParams.toString();

    let response;
    try {
        response = await fetch(url, { method: 'GET' });
    } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        throw new Error(`Failed to connect to the Remotive API: ${detail}`);
    }

    if (!response.ok) {
        throw new Error(
            `Remotive API request failed with status ${response.status} ${response.statusText}`.trim()
        );
    }

    let data;
    try {
        data = await response.json();
    } catch {
        throw new Error('Remotive API returned invalid JSON.');
    }

    if (!data || !Array.isArray(data.jobs)) {
        throw new Error('Invalid Remotive API response: expected a jobs array.');
    }

    // Return the original records so their listing URLs remain available for attribution.
    return data.jobs;
}

module.exports = { fetchRemotiveJobs };
