# Portfolio API Contracts

## Overview
This document outlines the API contracts for Vivek Kumar Kushwaha's portfolio website, detailing the current mock data structure and planned backend integration.

## Current Mock Data Structure

### Personal Information
```javascript
personal: {
  name: "Vivek Kumar Kushwaha",
  title: "Senior Software Engineer", 
  subtitle: "DSA | System Design | TDD Practitioner | Spring Boot | React.js | DevOps Tools",
  location: "Bengaluru, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/vikupilot",
  email: "vivek.kushwaha@example.com",
  phone: "+91 9876543210",
  about: "Full professional summary..."
}
```

### Experience Data
```javascript
experience: [
  {
    id: 1,
    position: "Senior Software Engineer",
    company: "Ferguson GCC",
    duration: "May 2024 – Present",
    location: "Bengaluru (Hybrid)",
    type: "Full-time",
    skills: ["Spring Boot", "Redux", "Microservices"],
    description: ["Responsibility 1", "Responsibility 2"]
  }
]
```

### Skills Data
```javascript
skills: {
  technical: [
    { name: "Java", level: 95, category: "Backend" },
    { name: "React.js", level: 85, category: "Frontend" }
  ],
  concepts: ["Data Structures & Algorithms", "System Design"]
}
```

### Projects Data
```javascript
projects: [
  {
    id: 1,
    title: "Hand Written Text Recognition",
    description: "Project description...",
    tech: ["Python", "PyTesseract"],
    duration: "Jan 2019 – May 2019",
    institution: "Techno India Institute of Technology",
    type: "Academic Project",
    features: ["Feature 1", "Feature 2"]
  }
]
```

## Planned Backend API Endpoints

### 1. GET /api/portfolio/personal
**Response:**
```json
{
  "success": true,
  "data": {
    "name": "string",
    "title": "string",
    "subtitle": "string",
    "location": "string",
    "linkedin": "string",
    "email": "string", 
    "phone": "string",
    "about": "string"
  }
}
```

### 2. GET /api/portfolio/experience
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "position": "string",
      "company": "string", 
      "duration": "string",
      "location": "string",
      "type": "string",
      "skills": ["string"],
      "description": ["string"]
    }
  ]
}
```

### 3. GET /api/portfolio/skills
**Response:**
```json
{
  "success": true,
  "data": {
    "technical": [
      {
        "name": "string",
        "level": "number",
        "category": "string"
      }
    ],
    "concepts": ["string"]
  }
}
```

### 4. GET /api/portfolio/projects
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "title": "string",
      "description": "string",
      "tech": ["string"],
      "duration": "string", 
      "institution": "string",
      "type": "string",
      "features": ["string"]
    }
  ]
}
```

### 5. GET /api/portfolio/education
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "degree": "string",
      "institution": "string",
      "duration": "string",
      "location": "string",
      "skills": ["string"]
    }
  ]
}
```

### 6. POST /api/contact
**Request:**
```json
{
  "name": "string",
  "email": "string", 
  "subject": "string",
  "message": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "id": "string",
    "timestamp": "string"
  }
}
```

## Database Schema

### Collections Required:
1. **personal_info** - Single document with personal information
2. **experiences** - Collection of work experience documents
3. **skills** - Single document with technical skills and concepts
4. **projects** - Collection of project documents  
5. **education** - Collection of education documents
6. **contacts** - Collection to store contact form submissions

## Frontend Integration Points

### Current Mock Usage:
- `src/mock.js` contains all static data
- Components import from: `import { mockData } from '../mock';`
- Data accessed as: `mockData.personal`, `mockData.experience`, etc.

### Backend Integration Changes:
1. Replace mock imports with API service calls
2. Add loading states for API requests
3. Add error handling for failed requests
4. Implement data caching if needed

### API Service Structure:
```javascript
// services/portfolioService.js
const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

export const portfolioService = {
  getPersonalInfo: () => fetch(`${API_BASE}/portfolio/personal`),
  getExperience: () => fetch(`${API_BASE}/portfolio/experience`),
  getSkills: () => fetch(`${API_BASE}/portfolio/skills`),
  getProjects: () => fetch(`${API_BASE}/portfolio/projects`),
  getEducation: () => fetch(`${API_BASE}/portfolio/education`),
  submitContact: (data) => fetch(`${API_BASE}/contact`, { 
    method: 'POST', 
    body: JSON.stringify(data) 
  })
};
```

## Implementation Priority:
1. Setup MongoDB collections with initial data
2. Create backend API endpoints
3. Replace mock usage with API calls
4. Add loading states and error handling
5. Test all functionality

## Notes:
- All API endpoints should include proper error handling
- Contact form should validate email and required fields
- Consider adding rate limiting for contact form
- Portfolio data rarely changes, so caching is beneficial
- All dates should be consistently formatted
- Skills levels are percentages (0-100)