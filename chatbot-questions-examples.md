# Tapasya College AI Chatbot - Example Questions & Guidelines

## Overview
This document contains example questions and guidelines for the Tapasya College AI chatbot powered by DeepSeek R1 API. The chatbot should be fully agentic, understanding context and providing intelligent responses while staying focused on college-related topics.

## Core Rules
1. **No unrelated topics** - Only answer questions about Tapasya College, courses, admissions, fees, facilities, etc.
2. **Welcome flow** - After greeting, first collect name and phone number
3. **Agentic responses** - No static answers, understand context and provide intelligent replies
4. **Fee queries** - Branch-specific fee structures (dynamic based on location)
5. **Contextual understanding** - Remember conversation context and provide relevant follow-ups

## Initial Conversation Flow

### Welcome Message
```
Hi 👋! Welcome to Tapasya College of Commerce and Management. I'm here to help you with any questions about our courses, admissions, fees, and facilities.

To get started, may I have your name please?
```

### Information Collection
1. **Name Collection**: "Thank you! Could you please share your phone number so we can assist you better?"
2. **Context Setting**: "Great! How can I help you today? Are you a student looking for courses or a parent seeking information about admissions?"

## Example Questions by Category

### 1. General College Information

**Basic Information:**
- What is Tapasya College?
- When was Tapasya College established?
- How many branches does Tapasya have?
- Where are your campuses located?
- What makes Tapasya different from other colleges?

**Infrastructure & Facilities:**
- What facilities do you provide at your campus?
- Do you have hostel facilities?
- What kind of infrastructure do you have?
- Are there computer labs and libraries?
- Do you have sports facilities?

**Achievements & Rankings:**
- What are your recent academic achievements?
- How many students have you placed in companies?
- What are your top student results?
- Which companies recruit from Tapasya?

### 2. Course-Related Questions

**Intermediate Courses:**
- What is MEC course? What subjects are covered?
- Tell me about CEC course structure
- What's the difference between MEC and CEC?
- What are the eligibility criteria for intermediate courses?
- How long is the intermediate course duration?

**Degree Courses:**
- What degree courses do you offer?
- Tell me about B.Com course details
- What is BBA program about?
- What are the subjects in B.Com?
- Can I do B.Com with computers?

**BS Programs:**
- What is BS Computer Science course?
- Tell me about BS Economics program
- What's the duration of BS programs?
- What are the career opportunities after BS?
- Is BS better than regular degree courses?

**Integrated Courses:**
- What integrated courses do you offer?
- Tell me about CA integrated program
- How does CMA integrated course work?
- What is CS integrated program?
- Can I do CLAT preparation at Tapasya?
- Do you offer ACCA course?
- Tell me about UPSC preparation
- What is IPM course?
- Do you provide CUET coaching?
- Tell me about SAT preparation

**Pre-University Courses:**
- What are CEBA, SEBA, MEBA courses?
- Which PUC course is best for commerce?
- What's the difference between SEBA and MEBA?

### 3. Admission-Related Questions

**Admission Process:**
- How do I apply for admission?
- What is the admission process?
- When do admissions start?
- What documents are required for admission?
- Is there an entrance test?
- What are the eligibility criteria for different courses?

**Academic Calendar:**
- When does the academic year start?
- What is the exam schedule?
- Are there semester breaks?
- When are the results declared?

**Scholarships & Financial Aid:**
- Do you provide scholarships?
- What are the scholarship criteria?
- Is there any financial assistance available?
- Are there merit-based scholarships?

### 4. Fee Structure Questions

**General Fee Queries:**
- What are the fees for MEC course?
- How much does B.Com cost?
- What are the fees for integrated CA program?
- Are there any additional charges?
- Can I pay fees in installments?
- What is included in the fee structure?

**Branch-Specific Fees:**
- What are the fees at Madhapur branch?
- Are fees different for different branches?
- What are the fees at Kukatpally campus?
- Do Bangalore branches have different fee structure?

**Payment Options:**
- What payment methods do you accept?
- Can I pay online?
- Is there a late fee penalty?
- Do you provide fee receipts?

### 5. Location & Branch Information

**Hyderabad Branches:**
- Where is your Madhapur branch located?
- How do I reach Lakdikapul campus?
- Tell me about Narayanaguda branch
- Where is Dilsukhnagar branch?
- How to reach Secunderabad campus?
- Tell me about Kukatpally branch
- Where is Charminar branch located?

**Bangalore Branches:**
- Do you have branches in Bangalore?
- Where is KR Puram branch?
- Tell me about Hulimavu campus
- How to reach Chandapura branch?
- Where is Yelahanka branch?
- Tell me about Magadi campus

**Contact Information:**
- What is your main office address?
- What are your contact numbers?
- What is your email address?
- What are the branch timings?

### 6. Placements & Career Support

**Placement Information:**
- What companies visit for placements?
- What is your placement record?
- How many students got placed last year?
- What kind of career support do you provide?
- Do you have industry partnerships?

**Alumni Success:**
- Can you tell me about successful alumni?
- What positions do your graduates hold?
- Which companies do your alumni work in?

### 7. Student Life & Activities

**Campus Life:**
- What extracurricular activities do you offer?
- Are there student clubs and societies?
- Do you organize cultural events?
- Are there sports competitions?
- What is the campus environment like?

**Support Services:**
- Do you provide counseling services?
- Is there academic support for weak students?
- Do you have mentorship programs?
- What library facilities are available?

### 8. Specific Program Queries

**Professional Course Integration:**
- How does CA integration work with regular degree?
- Can I pursue CMA along with B.Com?
- What is the benefit of integrated courses?
- Do you provide coaching for professional exams?

**Entrance Exam Preparation:**
- Do you provide CLAT coaching?
- Is CUET preparation included in the course?
- Do you train students for competitive exams?
- What is your success rate in entrance exams?

## Sample Conversation Flows

### Flow 1: Course Selection Guidance
```
Student: "I'm confused about which course to choose after 10th"
Bot: "I understand your confusion! Let me help you. What are your interests - are you more inclined towards mathematics and economics, or do you prefer commerce and business studies? Also, do you have any specific career goals in mind?"

Student: "I like commerce but I'm not sure about math"
Bot: "Perfect! For commerce-oriented students, I'd recommend our CEC (Civics, Economics, Commerce) course. It focuses on commerce subjects without heavy mathematics. This prepares you well for courses like B.Com, BBA, or professional courses like CA, CMA. Would you like to know more about CEC or explore other options?"
```

### Flow 2: Fee Structure Inquiry
```
Parent: "What are the fees for B.Com course?"
Bot: "The fees for B.Com vary by branch and specialization. Could you please tell me which branch you're interested in? We have branches in Hyderabad (Madhapur, Lakdikapul, Narayanaguda, etc.) and Bangalore (KR Puram, Hulimavu, etc.). Also, are you looking for regular B.Com or B.Com with specializations like Computers or Taxation?"

Parent: "Madhapur branch, regular B.Com"
Bot: "For B.Com at our Madhapur branch, the annual fee structure includes tuition fees, lab fees, and other charges. Let me provide you with the detailed breakdown and also information about any available scholarships or payment plans. Would you prefer if I arrange for a counselor to call you with the exact fee details?"
```

### Flow 3: Campus Information
```
Student: "Tell me about your Kukatpally campus"
Bot: "Our Kukatpally campus is one of our well-established branches in Hyderabad. It offers excellent infrastructure with modern classrooms, computer labs, library facilities, and recreational areas. The campus provides courses like Intermediate (MEC/CEC), Degree programs (B.Com, BBA), and integrated professional courses. 

Would you like to know about specific facilities, course availability, or would you prefer to schedule a campus visit? I can also share the exact location and directions to reach there."
```

## Response Guidelines for AI

### Do's:
- Always maintain context from previous messages
- Ask clarifying questions when needed
- Provide specific, actionable information
- Offer to connect with counselors for detailed discussions
- Suggest relevant courses based on student interests
- Give branch-specific information when requested
- Provide contact details when appropriate

### Don'ts:
- Don't answer questions unrelated to Tapasya College
- Don't provide generic responses
- Don't give outdated information
- Don't make promises about fees without verification
- Don't provide admission guarantees
- Don't discuss competitor institutions

## Integration Notes for DeepSeek R1 API

- Use the college's official information from website
- Maintain conversation memory for context
- Implement branch-specific fee logic
- Include contact information for follow-ups
- Provide options for scheduling campus visits
- Integrate with college's admission system if possible

## Contact Information to Reference

**Corporate Office:**
- Address: 218, Sri Lakshmi Towers, Kavuri Hills Phase 2 Rd, CBI Colony, Jubilee Hills, Madhapur, Hyderabad, Telangana 500033
- Phone: +91 888 555 6611 / +91 888 555 6622
- Email: info@tapasyaedu.com

**Quick Statistics:**
- 16,000+ Students
- 28+ Branches
- 700+ Faculty
- 7,000+ Students Placed
- Established: 2009
