// Principio de Sustitución de Liskov (LSP)
export class Comment {
    constructor(id, text, image = null) {
        this.id = id;
        this.text = text;
        this.image = image;
        this.date = new Date().toISOString();
    }
}

export class CommentManager {
    constructor(storage, ui) {
        this.storage = storage;
        this.ui = ui;
        this.comments = [];
    }
    
    loadComments() {
        this.comments = this.storage.getComments();
        this.renderComments();
    }
    
    renderComments() {
        const container = document.getElementById('comments-list');
        if (!container) return;
        
        container.innerHTML = '';
        
        // Ordenar por fecha (más recientes primero)
        const sortedComments = [...this.comments].sort((a, b) => 
            new Date(b.date) - new Date(a.date)
        );
        
        sortedComments.forEach(comment => {
            const commentElement = this.ui.createCommentElement(comment);
            container.appendChild(commentElement);
        });
    }
    
    addComment(text, imageFile) {
        return new Promise((resolve, reject) => {
            let imageUrl = null;
            
            if (imageFile) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    imageUrl = e.target.result;
                    const comment = new Comment(
                        Date.now().toString(),
                        text,
                        imageUrl
                    );
                    
                    this.comments.push(comment);
                    this.storage.saveComments(this.comments);
                    this.renderComments();
                    resolve(comment);
                };
                reader.onerror = reject;
                reader.readAsDataURL(imageFile);
            } else {
                const comment = new Comment(Date.now().toString(), text);
                this.comments.push(comment);
                this.storage.saveComments(this.comments);
                this.renderComments();
                resolve(comment);
            }
        });
    }
}