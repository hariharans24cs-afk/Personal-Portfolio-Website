document.addEventListener('DOMContentLoaded', () => {
    const apiBase = '/api';

    // Modal elements
    const modal = document.getElementById('edit-modal');
    const modalTitle = document.getElementById('modal-title');
    const editForm = document.getElementById('edit-form');
    const formFields = document.getElementById('form-fields');
    const closeBtn = document.querySelector('.close-btn');

    let currentEditType = '';
    let currentEditId = '';

    // Close modal
    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => { if (event.target == modal) modal.style.display = 'none'; };

    // Fetch Profile
    const fetchProfile = () => {
        fetch(`${apiBase}/profile`)
            .then(res => res.json())
            .then(data => {
                if (data) {
                    document.getElementById('hero-name').textContent = `Hi, I'm ${data.name}`;
                    document.getElementById('about-bio').textContent = data.bio;
                    
                    if (data.socialLinks) {
                        if (data.socialLinks.github) document.getElementById('github-link').href = data.socialLinks.github;
                        if (data.socialLinks.linkedin) document.getElementById('linkedin-link').href = data.socialLinks.linkedin;
                        if (data.socialLinks.twitter) document.getElementById('twitter-link').href = data.socialLinks.twitter;
                    }

                    // Add edit button to about section if not exists
                    if (!document.querySelector('.profile-edit-btn')) {
                        const btn = document.createElement('button');
                        btn.className = 'btn btn-edit profile-edit-btn';
                        btn.innerHTML = '<i class="fas fa-edit"></i> Edit Profile';
                        btn.onclick = () => openEditModal('profile', data);
                        document.querySelector('.about .container').appendChild(btn);
                    }
                }
            });
    };

    // Fetch Skills
    const fetchSkills = () => {
        fetch(`${apiBase}/skills`)
            .then(res => res.json())
            .then(data => {
                const list = document.getElementById('skills-list');
                list.innerHTML = '';
                data.forEach(skill => {
                    const card = document.createElement('div');
                    card.className = 'skill-card';
                    card.innerHTML = `
                        <div class="skill-info">
                            <i class="${skill.icon || 'fas fa-code'} fa-2x" style="color: var(--primary-color); margin-bottom: 10px;"></i>
                            <h3>${skill.name}</h3>
                            <p>${skill.level}</p>
                            ${skill.yearsOfExperience ? `<p class="skill-experience">${skill.yearsOfExperience} years exp.</p>` : ''}
                        </div>
                        <div class="admin-controls">
                            <button class="btn-edit" onclick="event.stopPropagation(); openEditModal('skill', ${JSON.stringify(skill).replace(/"/g, '&quot;')})"><i class="fas fa-edit"></i></button>
                            <button class="btn-delete" onclick="event.stopPropagation(); deleteItem('skills', '${skill._id}')"><i class="fas fa-trash"></i></button>
                        </div>
                    `;
                    card.onclick = () => openEditModal('skill', skill);
                    list.appendChild(card);
                });
            });
    };

    // Fetch Projects
    const fetchProjects = () => {
        fetch(`${apiBase}/projects`)
            .then(res => res.json())
            .then(data => {
                const list = document.getElementById('projects-list');
                list.innerHTML = '';
                data.forEach(project => {
                    const card = document.createElement('div');
                    card.className = 'project-card';
                    card.innerHTML = `
                        <div class="project-info">
                            ${project.featured ? '<span class="tech-tag" style="background: gold; color: black; margin-bottom: 10px; display: inline-block;">FEATURED</span>' : ''}
                            <h3>${project.title}</h3>
                            <p>${project.description}</p>
                            <div class="tech-stack">
                                ${project.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                            </div>
                            <div class="admin-controls">
                                <a href="${project.githubLink}" target="_blank" class="btn btn-secondary">GitHub</a>
                                <button class="btn-edit" onclick="event.stopPropagation(); openEditModal('project', ${JSON.stringify(project).replace(/"/g, '&quot;')})"><i class="fas fa-edit"></i></button>
                                <button class="btn-delete" onclick="event.stopPropagation(); deleteItem('projects', '${project._id}')"><i class="fas fa-trash"></i></button>
                            </div>
                        </div>
                    `;
                    list.appendChild(card);
                });
            });
    };

    // Open Edit Modal
    window.openEditModal = (type, data) => {
        currentEditType = type;
        currentEditId = data._id || '';
        modalTitle.textContent = `Edit ${type.charAt(0).toUpperCase() + type.slice(1)}`;
        formFields.innerHTML = '';

        const fields = getFieldsForType(type, data);
        fields.forEach(field => {
            const group = document.createElement('div');
            group.className = 'form-group';
            group.innerHTML = `
                <label>${field.label}</label>
                ${field.type === 'textarea' 
                    ? `<textarea name="${field.name}" rows="3">${field.value || ''}</textarea>` 
                    : `<input type="${field.type}" name="${field.name}" value="${field.value || ''}">`
                }
            `;
            formFields.appendChild(group);
        });

        modal.style.display = 'block';
    };

    // Helper to get fields
    const getFieldsForType = (type, data) => {
        if (type === 'profile') {
            return [
                { label: 'Name', name: 'name', type: 'text', value: data.name },
                { label: 'Bio', name: 'bio', type: 'textarea', value: data.bio },
                { label: 'Location', name: 'location', type: 'text', value: data.location },
                { label: 'Phone', name: 'phone', type: 'text', value: data.phone },
                { label: 'Website', name: 'website', type: 'text', value: data.website }
            ];
        } else if (type === 'skill') {
            return [
                { label: 'Skill Name', name: 'name', type: 'text', value: data.name },
                { label: 'Level', name: 'level', type: 'text', value: data.level },
                { label: 'Category', name: 'category', type: 'text', value: data.category },
                { label: 'Icon Class (FontAwesome)', name: 'icon', type: 'text', value: data.icon },
                { label: 'Years of Experience', name: 'yearsOfExperience', type: 'number', value: data.yearsOfExperience }
            ];
        } else if (type === 'project') {
            return [
                { label: 'Title', name: 'title', type: 'text', value: data.title },
                { label: 'Description', name: 'description', type: 'textarea', value: data.description },
                { label: 'GitHub Link', name: 'githubLink', type: 'text', value: data.githubLink },
                { label: 'Live Demo', name: 'liveDemo', type: 'text', value: data.liveDemo },
                { label: 'Featured', name: 'featured', type: 'checkbox', value: data.featured ? 'checked' : '' }
            ];
        }
        return [];
    };

    // Handle Form Submit
    editForm.onsubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(editForm);
        const data = {};
        formData.forEach((value, key) => {
            if (key === 'featured') data[key] = true;
            else data[key] = value;
        });
        if (!data.featured && currentEditType === 'project') data.featured = false;

        try {
            const url = currentEditType === 'profile' ? `${apiBase}/profile` : `${apiBase}/${currentEditType}s/${currentEditId}`;
            const method = currentEditType === 'profile' ? 'POST' : 'PUT';

            const res = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                modal.style.display = 'none';
                refreshData();
            } else {
                alert('Failed to save changes');
            }
        } catch (err) {
            console.error('Error saving:', err);
        }
    };

    // Delete Item
    window.deleteItem = async (type, id) => {
        if (!confirm('Are you sure you want to delete this item?')) return;
        try {
            const res = await fetch(`${apiBase}/${type}/${id}`, { method: 'DELETE' });
            if (res.ok) refreshData();
            else alert('Failed to delete item');
        } catch (err) {
            console.error('Error deleting:', err);
        }
    };

    const refreshData = () => {
        fetchProfile();
        fetchSkills();
        fetchProjects();
    };

    // Initialize
    refreshData();

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = document.getElementById('form-status');
        status.textContent = 'Sending...';

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        try {
            const res = await fetch(`${apiBase}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                status.textContent = 'Message sent successfully!';
                contactForm.reset();
            } else {
                status.textContent = 'Failed to send message.';
            }
        } catch (err) {
            status.textContent = 'Error sending message.';
        }
    });
});
