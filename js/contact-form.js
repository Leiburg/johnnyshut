// Contact Form Handler
// This file will be loaded separately to avoid exposing tokens in the main layout

async function createGitHubIssue(name, email, subject, message) {
    // GitHub repository information
    const repoOwner = 'johnnyshut';
    const repoName = 'johnnyshut.github.io';
    
    try {
        // Create issue directly using GitHub API
        // Note: This requires the token to be available in the browser
        // For security, we'll use a different approach - trigger GitHub Action
        
        // For now, we'll use a simple approach that doesn't require token exposure
        // This will trigger the GitHub Action which has access to the secret
        
        const response = await fetch(`https://api.github.com/repos/${repoOwner}/${repoName}/dispatches`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/vnd.github.v3+json'
                // No Authorization header - we'll use a different approach
            },
            body: JSON.stringify({
                event_type: 'contact-form',
                client_payload: {
                    name: name,
                    email: email,
                    subject: subject,
                    message: message
                }
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            if (response.status === 401) {
                throw new Error('Требуется аутентификация. Настройте Personal Access Token в секретах.');
            } else if (response.status === 403) {
                throw new Error('Доступ запрещен. Проверьте права доступа токена.');
            } else if (response.status === 404) {
                throw new Error('Репозиторий не найден или Actions отключены.');
            } else {
                throw new Error(`GitHub API ошибка: ${response.status} - ${errorData.message || 'Неизвестная ошибка'}`);
            }
        }
        
        console.log('GitHub Action triggered successfully');
        return { success: true };
        
    } catch (error) {
        console.error('Failed to trigger GitHub Action:', error);
        throw error;
    }
}

// Make function available globally
window.createGitHubIssue = createGitHubIssue;
