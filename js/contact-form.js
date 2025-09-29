// Contact Form Handler
// Creates GitHub Issues via repository_dispatch

async function createGitHubIssue(name, email, subject, message) {
    // GitHub repository information
    const repoOwner = 'johnnyshut';
    const repoName = 'johnnyshut.github.io';
    
    try {
        // Trigger GitHub Action using repository_dispatch
        const response = await fetch(`https://api.github.com/repos/${repoOwner}/${repoName}/dispatches`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/vnd.github.v3+json'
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
                throw new Error('Требуется аутентификация. Проверьте настройки репозитория.');
            } else if (response.status === 403) {
                throw new Error('Доступ запрещен. Проверьте права доступа.');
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
