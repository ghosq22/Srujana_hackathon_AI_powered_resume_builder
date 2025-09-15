// Data structures
        const skills = [
            'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'Angular', 'Vue.js',
            'Machine Learning', 'Data Science', 'AWS', 'Docker', 'Kubernetes', 'MongoDB',
            'PostgreSQL', 'Git', 'Linux', 'DevOps', 'Cybersecurity', 'Blockchain'
        ];

        const companies = {
            google: {
                name: 'Google',
                logo: '🔍',
                requiredSkills: ['JavaScript', 'Python', 'Machine Learning', 'AWS', 'Git'],
                description: 'Leading technology company focusing on search, cloud, and AI'
            },
            microsoft: {
                name: 'Microsoft',
                logo: '🪟',
                requiredSkills: ['C++', 'Python', 'Azure', 'DevOps', 'Git'],
                description: 'Global technology leader in productivity and cloud services'
            },
            amazon: {
                name: 'Amazon',
                logo: '📦',
                requiredSkills: ['Java', 'Python', 'AWS', 'Docker', 'Linux'],
                description: 'E-commerce and cloud computing giant'
            },
            meta: {
                name: 'Meta',
                logo: '👥',
                requiredSkills: ['React', 'JavaScript', 'Python', 'Machine Learning', 'Git'],
                description: 'Social media and virtual reality technology company'
            },
            netflix: {
                name: 'Netflix',
                logo: '🎬',
                requiredSkills: ['Java', 'Python', 'AWS', 'Kubernetes', 'Data Science'],
                description: 'Streaming entertainment service and content creator'
            }
        };

        const learningResources = {
            'JavaScript': 'https://www.youtube.com/watch?v=PkZNo7MFNFg',
            'Python': 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
            'Java': 'https://www.youtube.com/watch?v=eIrMbAQSU34',
            'C++': 'https://www.youtube.com/watch?v=vLnPwxZdW4Y',
            'React': 'https://www.youtube.com/watch?v=w7ejDZ8SWv8',
            'Node.js': 'https://www.youtube.com/watch?v=TlB_eWDSMt4',
            'Machine Learning': 'https://www.youtube.com/watch?v=ukzFI9rgwfU',
            'AWS': 'https://www.youtube.com/watch?v=3hLmDS179YE',
            'Docker': 'https://www.youtube.com/watch?v=fqMOX6JJhGo',
            'Kubernetes': 'https://www.youtube.com/watch?v=X48VuDVv0do',
            'Data Science': 'https://www.youtube.com/watch?v=ua-CiDNNj30'
        };

        let userSkills = [];
        let userProfile = {};

        // Initialize the application
        function init() {
            populateSkillsGrid();
            populateCompaniesList();
        }

        // Navigation
        function showSection(sectionId, event) {
            // Hide all sections
            document.querySelectorAll('.section-content').forEach(section => {
                section.classList.add('hidden');
            });
            
            // Show selected section
            document.getElementById(sectionId).classList.remove('hidden');
            
            // Update navigation buttons
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('bg-blue-600', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-700');
            });
            
            if (event && event.target) {
                event.target.classList.remove('bg-gray-200', 'text-gray-700');
                event.target.classList.add('bg-blue-600', 'text-white');
            }
        }

        // Populate skills grid
        function populateSkillsGrid() {
            const skillsGrid = document.getElementById('skillsGrid');
            skillsGrid.innerHTML = '';
            
            skills.forEach(skill => {
                const skillDiv = document.createElement('div');
                skillDiv.className = 'skill-tag';
                skillDiv.innerHTML = `
                    <label class="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-300">
                        <input type="checkbox" value="${skill}" onchange="updateUserSkills()" class="text-blue-600 focus:ring-blue-500">
                        <span class="text-sm font-medium">${skill}</span>
                    </label>
                `;
                skillsGrid.appendChild(skillDiv);
            });
        }

        // Update user skills
        function updateUserSkills() {
            const checkboxes = document.querySelectorAll('#skillsGrid input[type="checkbox"]:checked');
            userSkills = Array.from(checkboxes).map(cb => cb.value);
            updateSkillRecommendations();
        }

        // Handle resume form submission
        document.getElementById('resumeForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Collect form data
            userProfile = {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                linkedin: document.getElementById('linkedin').value,
                degree: document.getElementById('degree').value,
                major: document.getElementById('major').value,
                university: document.getElementById('university').value,
                experience: document.getElementById('experience').value,
                projects: document.getElementById('projects').value,
                skills: userSkills
            };
            
            generateResumePreview();
            updateSkillRecommendations();
        });

        // Generate resume preview
        function generateResumePreview() {
            const resumeContent = document.getElementById('resumeContent');
            
            resumeContent.innerHTML = `
                <div class="space-y-6">
                    <div class="text-center border-b pb-4">
                        <h1 class="text-2xl font-bold text-gray-800">${userProfile.fullName}</h1>
                        <div class="flex justify-center space-x-4 mt-2 text-sm text-gray-600">
                            <span>📧 ${userProfile.email}</span>
                            <span>📱 ${userProfile.phone}</span>
                            ${userProfile.linkedin ? `<span>🔗 LinkedIn</span>` : ''}
                        </div>
                    </div>
                    
                    <div>
                        <h2 class="text-lg font-semibold text-gray-800 mb-2">🎓 Education</h2>
                        <p><strong>${userProfile.degree} in ${userProfile.major}</strong></p>
                        <p class="text-gray-600">${userProfile.university}</p>
                    </div>
                    
                    <div>
                        <h2 class="text-lg font-semibold text-gray-800 mb-2">💻 Technical Skills</h2>
                        <div class="flex flex-wrap gap-2">
                            ${userProfile.skills.map(skill => `<span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">${skill}</span>`).join('')}
                        </div>
                    </div>
                    
                    ${userProfile.experience ? `
                    <div>
                        <h2 class="text-lg font-semibold text-gray-800 mb-2">💼 Experience</h2>
                        <p class="text-gray-700">${userProfile.experience}</p>
                    </div>
                    ` : ''}
                    
                    <div>
                        <h2 class="text-lg font-semibold text-gray-800 mb-2">🚀 Projects</h2>
                        <p class="text-gray-700">${userProfile.projects}</p>
                    </div>
                </div>
            `;
            
            document.getElementById('resumePreview').classList.remove('hidden');
        }

        // Download resume as text file
        function downloadResume() {
            const resumeText = `
RESUME - ${userProfile.fullName}

Contact: ${userProfile.email} | ${userProfile.phone}
${userProfile.linkedin ? 'LinkedIn: ' + userProfile.linkedin : ''}

EDUCATION
${userProfile.degree} in ${userProfile.major}
${userProfile.university}

TECHNICAL SKILLS
${userProfile.skills.join(', ')}

${userProfile.experience ? 'EXPERIENCE\n' + userProfile.experience + '\n\n' : ''}

PROJECTS
${userProfile.projects}
            `;
            
            const blob = new Blob([resumeText], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${userProfile.fullName}_Resume.txt`;
            a.click();
            URL.revokeObjectURL(url);
            
            alert('✅ Resume downloaded successfully!');
        }

        // Analyze uploaded resume
        function analyzeResume() {
            const file = document.getElementById('resumeUpload').files[0];
            if (!file) return;
            
            // Simulate ATS analysis
            setTimeout(() => {
                const score = Math.floor(Math.random() * 30) + 70; // Random score between 70-100
                
                const issues = [
                    { type: 'warning', text: 'Consider using more action verbs in your experience section' },
                    { type: 'error', text: 'Missing contact information in header' },
                    { type: 'suggestion', text: 'Add quantifiable achievements to your projects' },
                    { type: 'warning', text: 'Skills section could be better organized by category' }
                ];
                
                displayATSResults(score, issues);
            }, 2000);
        }

        // Display ATS results
        function displayATSResults(score, issues) {
            const atsResults = document.getElementById('atsResults');
            const atsScore = document.getElementById('atsScore');
            const atsIssues = document.getElementById('atsIssues');
            
            // Score display
            const scoreColor = score >= 80 ? 'green' : score >= 60 ? 'yellow' : 'red';
            atsScore.innerHTML = `
                <div class="bg-gray-100 rounded-lg p-6">
                    <div class="flex items-center justify-between mb-4">
                        <h4 class="text-lg font-semibold">ATS Compatibility Score</h4>
                        <span class="text-3xl font-bold text-${scoreColor}-600">${score}%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-3">
                        <div class="progress-bar bg-${scoreColor}-600 h-3 rounded-full" style="width: ${score}%"></div>
                    </div>
                </div>
            `;
            
            // Issues display
            atsIssues.innerHTML = issues.map(issue => {
                const iconMap = {
                    error: '❌',
                    warning: '⚠️',
                    suggestion: '💡'
                };
                
                const colorMap = {
                    error: 'red',
                    warning: 'yellow',
                    suggestion: 'blue'
                };
                
                return `
                    <div class="flex items-start space-x-3 p-4 bg-${colorMap[issue.type]}-50 border border-${colorMap[issue.type]}-200 rounded-lg">
                        <span class="text-xl">${iconMap[issue.type]}</span>
                        <p class="text-${colorMap[issue.type]}-800">${issue.text}</p>
                    </div>
                `;
            }).join('');
            
            atsResults.classList.remove('hidden');
        }

        // Populate companies list
        function populateCompaniesList() {
            const companiesList = document.getElementById('companiesList');
            
            Object.entries(companies).forEach(([key, company]) => {
                const companyDiv = document.createElement('div');
                companyDiv.className = 'p-4 border border-gray-200 rounded-lg hover:shadow-md transition duration-300';
                companyDiv.innerHTML = `
                    <div class="flex items-center space-x-3 mb-2">
                        <span class="text-2xl">${company.logo}</span>
                        <h4 class="font-semibold text-lg">${company.name}</h4>
                    </div>
                    <p class="text-gray-600 text-sm mb-3">${company.description}</p>
                    <div class="flex flex-wrap gap-1">
                        ${company.requiredSkills.map(skill => 
                            `<span class="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">${skill}</span>`
                        ).join('')}
                    </div>
                `;
                companiesList.appendChild(companyDiv);
            });
        }

        // Update skill recommendations
        function updateSkillRecommendations() {
            if (userSkills.length === 0) return;
            
            const recommendations = document.getElementById('skillRecommendations');
            
            // Find matching companies
            const matchingCompanies = [];
            Object.entries(companies).forEach(([key, company]) => {
                const matchingSkills = company.requiredSkills.filter(skill => userSkills.includes(skill));
                const matchPercentage = (matchingSkills.length / company.requiredSkills.length) * 100;
                
                if (matchingSkills.length > 0) {
                    matchingCompanies.push({
                        ...company,
                        key,
                        matchingSkills,
                        matchPercentage: Math.round(matchPercentage),
                        missingSkills: company.requiredSkills.filter(skill => !userSkills.includes(skill))
                    });
                }
            });
            
            // Sort by match percentage
            matchingCompanies.sort((a, b) => b.matchPercentage - a.matchPercentage);
            
            recommendations.innerHTML = matchingCompanies.map(company => `
                <div class="p-4 border border-gray-200 rounded-lg">
                    <div class="flex items-center justify-between mb-2">
                        <div class="flex items-center space-x-2">
                            <span class="text-xl">${company.logo}</span>
                            <h4 class="font-semibold">${company.name}</h4>
                        </div>
                        <span class="text-sm font-medium text-green-600">${company.matchPercentage}% match</span>
                    </div>
                    
                    ${company.missingSkills.length > 0 ? `
                        <div class="mt-2">
                            <p class="text-sm text-gray-600 mb-1">Skills to develop:</p>
                            <div class="flex flex-wrap gap-1">
                                ${company.missingSkills.map(skill => 
                                    `<span class="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">${skill}</span>`
                                ).join('')}
                            </div>
                        </div>
                    ` : '<p class="text-sm text-green-600">✅ You have all required skills!</p>'}
                </div>
            `).join('');
        }

        // Generate learning path
        function generateLearningPath() {
            const targetCompany = document.getElementById('targetCompany').value;
            if (!targetCompany || userSkills.length === 0) return;
            
            const company = companies[targetCompany];
            const missingSkills = company.requiredSkills.filter(skill => !userSkills.includes(skill));
            const matchingSkills = company.requiredSkills.filter(skill => userSkills.includes(skill));
            
            // Skill gap analysis
            const skillGapContent = document.getElementById('skillGapContent');
            skillGapContent.innerHTML = `
                <div class="grid md:grid-cols-2 gap-6">
                    <div class="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 class="font-semibold text-green-800 mb-2">✅ Skills You Have (${matchingSkills.length}/${company.requiredSkills.length})</h4>
                        <div class="space-y-1">
                            ${matchingSkills.map(skill => `<span class="block text-sm text-green-700">${skill}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <h4 class="font-semibold text-red-800 mb-2">📚 Skills to Learn (${missingSkills.length})</h4>
                        <div class="space-y-1">
                            ${missingSkills.map(skill => `<span class="block text-sm text-red-700">${skill}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `;
            
            // Learning path
            if (missingSkills.length > 0) {
                const learningPathContent = document.getElementById('learningPathContent');
                learningPathContent.innerHTML = `
                    <div class="space-y-4">
                        ${missingSkills.map((skill, index) => `
                            <div class="p-4 border border-gray-200 rounded-lg">
                                <div class="flex items-center justify-between mb-2">
                                    <h4 class="font-semibold">Step ${index + 1}: Learn ${skill}</h4>
                                    <span class="text-sm text-gray-500">Estimated: 2-4 weeks</span>
                                </div>
                                <p class="text-gray-600 text-sm mb-3">Master ${skill} to meet ${company.name}'s requirements</p>
                                ${learningResources[skill] ? `
                                    <a href="${learningResources[skill]}" target="_blank" class="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800">
                                        <span>🎥</span>
                                        <span class="text-sm">Watch YouTube Course</span>
                                        <span>↗️</span>
                                    </a>
                                ` : '<p class="text-sm text-gray-500">Learning resources coming soon!</p>'}
                            </div>
                        `).join('')}
                        
                        <div class="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <h4 class="font-semibold text-blue-800 mb-2">🎯 Success Timeline</h4>
                            <p class="text-blue-700 text-sm">Complete all skills in approximately ${missingSkills.length * 3} weeks to be ready for ${company.name} applications!</p>
                        </div>
                    </div>
                `;
                
                document.getElementById('learningPath').classList.remove('hidden');
            } else {
                const learningPathContent = document.getElementById('learningPathContent');
                learningPathContent.innerHTML = `
                    <div class="p-6 bg-green-50 border border-green-200 rounded-lg text-center">
                        <div class="text-4xl mb-4">🎉</div>
                        <h4 class="font-semibold text-green-800 mb-2">Congratulations!</h4>
                        <p class="text-green-700">You already have all the required skills for ${company.name}. You're ready to apply!</p>
                    </div>
                `;
                document.getElementById('learningPath').classList.remove('hidden');
            }
            
            document.getElementById('skillGapAnalysis').classList.remove('hidden');
        }

        // Initialize the application when page loads
        document.addEventListener('DOMContentLoaded', init);