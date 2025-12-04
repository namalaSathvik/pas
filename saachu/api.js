const API_URL = 'http://localhost:5000/api';

function isLoggedIn() {
    return !!localStorage.getItem('token');
}

function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

function getToken() {
    return localStorage.getItem('token');
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

async function loadAllArticles() {
    try {
        const response = await fetch(`${API_URL}/articles`);
        const data = await response.json();
        return data.articles || [];
    } catch (error) {
        console.error('Failed to load articles:', error);
        return [];
    }
}

async function createArticle(title, content, category) {
    const token = getToken();
    
    if (!token) {
        alert('Please login first');
        window.location.href = 'login.html';
        return null;
    }

    try {
        const response = await fetch(`${API_URL}/articles`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                title,
                content,
                tags: category ? [category] : []
            })
        });

        const data = await response.json();
        
        if (data.article) {
            return data.article;
        } else {
            throw new Error(data.error || 'Failed to create article');
        }
    } catch (error) {
        console.error('Create article error:', error);
        throw error;
    }
}
