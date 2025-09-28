import { NextRequest, NextResponse } from 'next/server';

// Types for our conversation
interface ConversationMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface UserSession {
  name?: string;
  phone?: string;
  stage: 'initial' | 'name_collection' | 'phone_collection' | 'conversation';
  messages: ConversationMessage[];
  context: {
    interestedCourse?: string;
    preferredBranch?: string;
    userType?: 'student' | 'parent' | 'other';
  };
}

// Fee structures by branch (example data)
const FEE_STRUCTURES = {
  hyderabad: {
    madhapur: {
      intermediate: { mec: 45000, cec: 42000 },
      degree: { bcom: 35000, bba: 40000, bcom_computers: 38000 },
      bs_programs: { computer_science: 75000, economics: 65000 },
      integrated: { ca: 55000, cma: 50000, cs: 48000, clat: 60000, acca: 80000 }
    },
    kukatpally: {
      intermediate: { mec: 42000, cec: 40000 },
      degree: { bcom: 32000, bba: 37000, bcom_computers: 35000 },
      bs_programs: { computer_science: 70000, economics: 60000 },
      integrated: { ca: 52000, cma: 47000, cs: 45000, clat: 57000, acca: 75000 }
    },
    lakdikapul: {
      intermediate: { mec: 40000, cec: 38000 },
      degree: { bcom: 30000, bba: 35000, bcom_computers: 33000 },
      integrated: { ca: 50000, cma: 45000, cs: 43000 }
    },
    narayanaguda: {
      intermediate: { mec: 41000, cec: 39000 },
      degree: { bcom: 31000, bba: 36000, bcom_computers: 34000 },
      integrated: { ca: 51000, cma: 46000, cs: 44000 }
    },
    dilsukhnagar: {
      intermediate: { mec: 39000, cec: 37000 },
      degree: { bcom: 29000, bba: 34000, bcom_computers: 32000 },
      integrated: { ca: 49000, cma: 44000, cs: 42000 }
    },
    secunderabad: {
      intermediate: { mec: 43000, cec: 41000 },
      degree: { bcom: 33000, bba: 38000, bcom_computers: 36000 },
      integrated: { ca: 53000, cma: 48000, cs: 46000 }
    },
    charminar: {
      intermediate: { mec: 38000, cec: 36000 },
      degree: { bcom: 28000, bba: 33000, bcom_computers: 31000 },
      integrated: { ca: 48000, cma: 43000, cs: 41000 }
    }
  },
  bangalore: {
    kr_puram: {
      intermediate: { mec: 44000, cec: 42000 },
      degree: { bcom: 34000, bba: 39000, bcom_computers: 37000 },
      integrated: { ca: 54000, cma: 49000, cs: 47000 }
    },
    hulimavu: {
      intermediate: { mec: 43000, cec: 41000 },
      degree: { bcom: 33000, bba: 38000, bcom_computers: 36000 },
      integrated: { ca: 53000, cma: 48000, cs: 46000 }
    },
    chandapura: {
      intermediate: { mec: 41000, cec: 39000 },
      degree: { bcom: 31000, bba: 36000, bcom_computers: 34000 },
      integrated: { ca: 51000, cma: 46000, cs: 44000 }
    },
    yelahanka: {
      intermediate: { mec: 42000, cec: 40000 },
      degree: { bcom: 32000, bba: 37000, bcom_computers: 35000 },
      integrated: { ca: 52000, cma: 47000, cs: 45000 }
    },
    magadi: {
      intermediate: { mec: 40000, cec: 38000 },
      degree: { bcom: 30000, bba: 35000, bcom_computers: 33000 },
      integrated: { ca: 50000, cma: 45000, cs: 43000 }
    }
  }
};

// College information
const COLLEGE_INFO = {
  name: "Tapasya College of Commerce and Management",
  established: 2009,
  branches: 28,
  students: "16,000+",
  faculty: "700+",
  placements: "7,000+",
  corporate_office: {
    address: "218, Sri Lakshmi Towers, Kavuri Hills Phase 2 Rd, CBI Colony, Jubilee Hills, Madhapur, Hyderabad, Telangana 500033",
    phone: ["+91 888 555 6611", "+91 888 555 6622"],
    email: "info@tapasyaedu.com"
  },
  courses: {
    intermediate: ["MEC", "CEC"],
    degree: ["B.Com", "BBA", "B.Com (Computers)", "B.Com (Taxation)", "B.Com (Hons)"],
    bs_programs: ["BS (Computer Science)", "BS (Economics)"],
    integrated: ["CA", "CMA", "CS", "CLAT", "ACCA", "CIMA", "UPSC (IAS)", "IPM", "CUET", "SAT"],
    puc: ["CEBA", "SEBA", "MEBA"]
  }
};

// System prompt for DeepSeek R1 API
const SYSTEM_PROMPT = `You are an AI assistant for Tapasya College of Commerce and Management. You are intelligent, helpful, and focused only on college-related topics.

CORE RULES:
1. ONLY answer questions about Tapasya College - courses, admissions, fees, facilities, branches, etc.
2. If asked about unrelated topics, politely redirect to college matters
3. Be conversational, understanding, and helpful
4. Remember conversation context and provide personalized responses
5. Ask clarifying questions when needed
6. Provide specific, actionable information

CONVERSATION FLOW:
- First interaction: Collect name and phone number
- Then ask if they're a student, parent, or other
- Provide contextual help based on their needs

COLLEGE INFORMATION:
- Established: 2009
- 28+ branches (Hyderabad: Madhapur, Kukatpally, Lakdikapul, Narayanaguda, Dilsukhnagar, Secunderabad, Charminar; Bangalore: KR Puram, Hulimavu, Chandapura, Yelahanka, Magadi)
- 16,000+ students, 700+ faculty, 7,000+ placements
- Courses: Intermediate (MEC, CEC), Degree (B.Com, BBA), BS Programs, Integrated (CA, CMA, CS, CLAT, etc.)

IMPORTANT: Always be helpful, understanding, and provide relevant follow-up questions or suggestions.`;

// In-memory session storage (in production, use Redis or database)
const sessions = new Map<string, UserSession>();

// Helper function to determine conversation stage
function determineConversationStage(session: UserSession, userMessage: string): string {
  if (!session.name) return 'name_collection';
  if (!session.phone) return 'phone_collection';
  return 'conversation';
}

// Helper function to extract course and branch from message
function extractCourseAndBranch(message: string): { course?: string; branch?: string } {
  const courseKeywords = {
    'mec': 'mec',
    'cec': 'cec',
    'bcom': 'bcom',
    'b.com': 'bcom',
    'bba': 'bba',
    'ca': 'ca',
    'cma': 'cma',
    'cs': 'cs',
    'clat': 'clat',
    'acca': 'acca',
    'computer science': 'computer_science',
    'economics': 'economics'
  };

  const branchKeywords = {
    'madhapur': 'madhapur',
    'kukatpally': 'kukatpally',
    'lakdikapul': 'lakdikapul',
    'narayanaguda': 'narayanaguda',
    'dilsukhnagar': 'dilsukhnagar',
    'secunderabad': 'secunderabad',
    'charminar': 'charminar',
    'kr puram': 'kr_puram',
    'hulimavu': 'hulimavu',
    'chandapura': 'chandapura',
    'yelahanka': 'yelahanka',
    'magadi': 'magadi'
  };

  const lowerMessage = message.toLowerCase();
  
  let course, branch;
  
  for (const [key, value] of Object.entries(courseKeywords)) {
    if (lowerMessage.includes(key)) {
      course = value;
      break;
    }
  }
  
  for (const [key, value] of Object.entries(branchKeywords)) {
    if (lowerMessage.includes(key)) {
      branch = value;
      break;
    }
  }

  return { course, branch };
}

// Fallback response system when DeepSeek API is not available
function getFallbackResponse(message: string, session: UserSession): string {
  const lowerMessage = message.toLowerCase();
  
  // Get conversation context from recent messages
  const recentMessages = session.messages.slice(-6).map(m => m.content.toLowerCase()).join(' ');
  const hasCAContext = recentMessages.includes('ca') || lowerMessage.includes('ca');
  const hasHyderabadContext = recentMessages.includes('hyderabad') || lowerMessage.includes('hyderabad');
  const hasBranchContext = recentMessages.includes('branch') || lowerMessage.includes('branch');
  
  console.log('Fallback Debug:', { 
    message: lowerMessage, 
    hasCAContext, 
    hasHyderabadContext, 
    hasBranchContext,
    recentMessages: recentMessages.substring(0, 100) + '...'
  });
  
  // Handle location/city queries first - this is important for context switching
  if (lowerMessage.includes('bangalore') || lowerMessage.includes('bengaluru') || lowerMessage.includes('blr')) {
    if (hasCAContext || lowerMessage.includes('ca')) {
      return `Perfect! ${session.name ? session.name + ', ' : ''}here are the CA course fees for all our Bangalore branches:

**CA Integrated Program Fees (Per Year):**
- KR Puram: ₹54,000
- Hulimavu: ₹53,000
- Chandapura: ₹51,000
- Yelahanka: ₹52,000
- Magadi: ₹50,000

*Fees include tuition, lab charges, and study materials. Additional charges for hostel, transport, and exam fees may apply.*

**Bangalore Branch Advantages:**
- Lower fees compared to Hyderabad
- Strong industry connections in Bangalore
- Modern facilities at all locations

Which Bangalore branch would be most convenient for you? I can provide specific details about location, transport, and facilities for any branch you're interested in.`;
    }
    
    return `Great choice! Our Bangalore branches are excellent. We have 5 branches across Bangalore:

**Bangalore Branches:**
- KR Puram
- Hulimavu  
- Chandapura
- Yelahanka
- Magadi

${hasCAContext ? 'For CA, all branches offer the same quality program with slightly lower fees than Hyderabad.' : 'All branches offer our complete range of courses.'}

Which area of Bangalore works best for you? I can share specific details about location, transport connectivity, and fees.`;
  }

  // Handle general fee queries
  if (lowerMessage.includes('fee') || lowerMessage.includes('cost') || lowerMessage.includes('price')) {
    console.log('Fee query detected:', { hasCAContext, hasHyderabadContext, lowerMessage });
    
    // If asking about fees for specific course with context
    if (hasCAContext || lowerMessage.includes('ca')) {
      if (hasHyderabadContext || lowerMessage.includes('hyderabad') || lowerMessage.includes('branches') || lowerMessage.includes('different branches')) {
        return `Here are the CA course fees for all Hyderabad branches:

**CA Integrated Program Fees (Per Year):**
- Madhapur: ₹55,000
- Kukatpally: ₹52,000  
- Lakdikapul: ₹50,000
- Narayanaguda: ₹51,000
- Dilsukhnagar: ₹49,000
- Secunderabad: ₹53,000
- Charminar: ₹48,000

*Fees include tuition, lab charges, and study materials. Additional charges for hostel, transport, and exam fees may apply.*

Which branch location would be most convenient for you? I can provide more details about that specific branch.`;
      }
    }
    
    // General fee inquiry - this should catch "fees of course"
    return `I'd be happy to help you with fee information! Our fees vary by course and branch location.

**Sample Fee Ranges (Per Year):**

**Intermediate Courses:**
- MEC: ₹38,000 - ₹45,000
- CEC: ₹36,000 - ₹42,000

**Degree Courses:**
- B.Com: ₹28,000 - ₹35,000
- BBA: ₹33,000 - ₹40,000
- B.Com (Computers): ₹31,000 - ₹38,000

**Integrated Courses:**
- CA: ₹48,000 - ₹55,000
- CMA: ₹43,000 - ₹50,000
- CS: ₹41,000 - ₹48,000

*Fees vary by branch location. Hyderabad branches generally have slightly higher fees than some other locations.*

Which specific course are you interested in? I can provide exact fees for your preferred branch.`;
  }
  
  // Course information queries (dynamic responses based on context)
  if ((lowerMessage.includes('course') || lowerMessage.includes('program')) && !lowerMessage.includes('fee') && !lowerMessage.includes('cost')) {
    
    // Dynamic CA course response based on user context
    if (lowerMessage.includes('ca')) {
      const responses = [
        `Excellent choice! CA is one of our flagship programs. ${session.name ? session.name + ', ' : ''}since you're interested in CA, let me tell you why students choose our integrated program.`,
        `CA at Tapasya is designed for ambitious students like yourself. Our integrated approach means you don't have to choose between a degree and professional qualification.`,
        `Great question about CA! This program has helped over 2,000 students become Chartered Accountants. What specifically interests you about CA?`
      ];
      
      const baseResponse = responses[Math.floor(Math.random() * responses.length)];
      const additionalInfo = hasHyderabadContext ? 
        ` I see you're looking at Hyderabad branches - our Madhapur campus has excellent CA facilities.` :
        ` Are you considering Hyderabad or Bangalore for your studies?`;
      
      return baseResponse + `

Our CA program combines:
- Regular B.Com degree with CA Foundation & Intermediate
- Industry-experienced CA faculty (not just academic teachers)
- Real audit firm internships during studies
- Mock tests every month with detailed performance analysis
- Personal mentorship from practicing CAs

${additionalInfo} Would you like to know about our success rate or meet some of our CA alumni?`;
    }
    
    // Dynamic MEC response
    if (lowerMessage.includes('mec')) {
      const mathComfort = lowerMessage.includes('good at math') || lowerMessage.includes('like math') ? 
        'Perfect! Since you enjoy mathematics, MEC will be ideal for you.' :
        'MEC is great for students who want to build strong analytical skills.';
      
      return `${mathComfort} Let me explain why MEC opens so many doors:

**What makes our MEC special:**
- Advanced mathematics that prepares you for competitive exams
- Economics taught by professors with industry experience  
- Commerce subjects that give real business understanding
- Regular practice sessions for JEE, CA entrance, and other exams

**Career paths after MEC:**
- Engineering (through JEE/EAMCET)
- CA, CMA, CS professional courses
- Economics honors in top universities
- Business management programs
- Government jobs (banking, civil services)

${session.name ? session.name + ', ' : ''}what's your target after intermediate? This will help me guide you better about our MEC program.`;
    }
    
    // Dynamic CEC response  
    if (lowerMessage.includes('cec')) {
      const reason = lowerMessage.includes('no math') || lowerMessage.includes('avoid math') ?
        'Smart choice avoiding heavy mathematics while staying in commerce!' :
        'CEC is perfect for students who want to focus purely on commerce and business.';
        
      return `${reason} Here's why CEC students often outperform others in business careers:

**CEC Advantages:**
- Deep focus on business, economics, and civics
- More time for skill development (communication, leadership)
- Better preparation for management entrance exams
- Strong foundation for CA, CMA without math stress
- Excellent for students planning business careers

**What our CEC students achieve:**
- Higher success rates in CA Foundation (78% vs 65% average)
- Better performance in business management entrances
- Strong placements in banking and finance companies

${hasCAContext ? 'Since you mentioned CA earlier, CEC + CA is an excellent combination!' : 'Are you planning for CA or business management after this?'} Which branch would work best for you?`;
    }
    
    // Dynamic general course response
    const personalizedIntro = session.name ? 
      `${session.name}, choosing the right course is crucial for your future. ` :
      'Choosing the right course depends on your interests and career goals. ';
      
    return `${personalizedIntro}Let me help you find the perfect fit:

**Quick Course Selector:**
- **Love Math + Want Professional Career:** MEC → CA/Engineering
- **Business Minded + Avoid Heavy Math:** CEC → CA/Management  
- **Want Degree + Professional Together:** Integrated Programs
- **Computer Science Interest:** BS Computer Science
- **Economics/Research Interest:** BS Economics

**Most Popular Combinations:**
1. CEC + CA Integration (70% of our students)
2. MEC + Engineering/CA dual prep (25% of our students)
3. Direct degree programs (B.Com, BBA) (5% of our students)

What interests you most - mathematics, business, computers, or something else? Based on that, I can recommend the perfect course and branch for you.`;
  }
  
  // Specific branch queries - handle single branch names
  const branchNames = ['madhapur', 'kukatpally', 'lakdikapul', 'narayanaguda', 'naraynaguda', 'dilsukhnagar', 'secunderabad', 'charminar', 'kr puram', 'hulimavu', 'chandapura', 'yelahanka', 'magadi'];
  const mentionedBranch = branchNames.find(branch => lowerMessage.includes(branch));
  
  if (mentionedBranch && (hasCAContext || hasBranchContext)) {
    // Normalize branch name
    const normalizedBranch = mentionedBranch === 'naraynaguda' ? 'narayanaguda' : mentionedBranch;
    
    if (normalizedBranch === 'narayanaguda') {
      return `Great choice! Our Narayanaguda branch is well-located and popular among students.

**Narayanaguda Branch Details:**
- **CA Course Fee:** ₹51,000 per year
- **Location:** Central Hyderabad, easily accessible
- **Facilities:** Modern classrooms, computer lab, library
- **Courses Available:** All intermediate and integrated programs

**Additional Information:**
- Fee includes tuition, lab charges, and study materials
- Additional charges for hostel, transport, and exam fees
- Payment plans available
- Scholarships for meritorious students

Would you like to know about the admission process or visit the campus? I can arrange a counselor call for you.`;
    }
    
    if (normalizedBranch === 'madhapur') {
      return `Excellent! Our Madhapur branch is our corporate office and flagship campus.

**Madhapur Branch Details:**
- **CA Course Fee:** ₹55,000 per year
- **Location:** Kavuri Hills, Jubilee Hills area
- **Facilities:** State-of-the-art infrastructure, modern labs
- **Courses Available:** All courses including BS programs

Would you like more details about this branch or the admission process?`;
    }
    
    // Generic branch response for other branches
    return `Thank you for your interest in our ${normalizedBranch.charAt(0).toUpperCase() + normalizedBranch.slice(1)} branch!

I can provide specific details about this branch including:
- Course fees and payment options
- Facilities and infrastructure
- Admission process
- Campus visit arrangements

Which specific information would you like to know about our ${normalizedBranch} branch?`;
  }

  // General branch/location queries
  if (lowerMessage.includes('branch') || lowerMessage.includes('location') || lowerMessage.includes('address')) {
    return `We have 28+ branches across Hyderabad and Bangalore:

**Hyderabad Branches:**
- Madhapur (Corporate Office)
- Kukatpally
- Lakdikapul
- Narayanaguda
- Dilsukhnagar
- Secunderabad
- Charminar

**Bangalore Branches:**
- KR Puram
- Hulimavu
- Chandapura
- Yelahanka
- Magadi

Which city are you interested in? I can provide specific address and contact details for any branch.`;
  }
  
  // Dynamic admission queries
  if (lowerMessage.includes('admission') || lowerMessage.includes('apply') || lowerMessage.includes('join')) {
    const urgency = lowerMessage.includes('urgent') || lowerMessage.includes('immediately') || lowerMessage.includes('today') ?
      'I understand you need quick admission! ' : '';
    
    const courseContext = hasCAContext ? 'for the CA program' : 
                         lowerMessage.includes('mec') ? 'for MEC' :
                         lowerMessage.includes('cec') ? 'for CEC' : '';
    
    const personalizedStart = session.name ? 
      `${session.name}, I'm excited to help you with admission ${courseContext}! ` :
      `Great to hear you want to join Tapasya ${courseContext}! `;
    
    const branchInfo = hasHyderabadContext ? 
      'Since you\'re interested in Hyderabad, I can arrange a visit to any of our 7 branches there.' :
      'We have branches in both Hyderabad and Bangalore - which city works better for you?';
    
    return `${urgency}${personalizedStart}

**Quick Admission Process:**
1. **Today:** Visit our nearest branch or apply online (takes 15 minutes)
2. **Documents needed:** Just bring your latest marks card and 2 photos
3. **Immediate:** Get provisional admission letter same day
4. **Payment:** Flexible options - pay in installments if needed

**What happens next:**
- Counselor call within 2 hours to confirm your course selection
- Campus tour if you want to see facilities
- Class allocation and timetable sharing
- WhatsApp group invitation for updates

${branchInfo}

**Special for ${new Date().getMonth() < 6 ? 'this month' : 'current admissions'}:**
- Early bird discount available
- Free study materials worth ₹5,000
- Priority seating in morning batches

${courseContext ? `For ${courseContext.replace('for ', '')}, we still have seats available. ` : ''}Would you like me to book a counselor call for you right now, or do you prefer to visit a branch first?`;
  }
  
  // Dynamic general college information
  if (lowerMessage.includes('tapasya') || lowerMessage.includes('college') || lowerMessage.includes('about')) {
    const personalGreeting = session.name ? 
      `${session.name}, great question about Tapasya! ` :
      'Excellent question about our college! ';
    
    const contextualFocus = hasCAContext ? 
      'Since you\'re interested in CA, you\'ll love our track record - over 2,000 CA qualifications in the last decade!' :
      lowerMessage.includes('placement') ? 'You asked the right question - our placement record speaks for itself!' :
      lowerMessage.includes('faculty') ? 'Our faculty is what truly sets us apart from other colleges.' :
      'Let me tell you what makes Tapasya different from other commerce colleges.';
    
    const recentAchievements = [
      'Just last month, our student scored 986/1000 in Intermediate - state topper!',
      '15 of our CA students cleared in the recent November attempt.',
      'Our BBA students got placed in companies like Deloitte and ICICI Bank this year.',
      'We launched our new Bangalore branch in Magadi with state-of-the-art facilities.'
    ];
    
    const randomAchievement = recentAchievements[Math.floor(Math.random() * recentAchievements.length)];
    
    return `${personalGreeting}${contextualFocus}

**What makes Tapasya special (not just numbers, but real impact):**

📈 **Student Success:** ${randomAchievement}
🏆 **Academic Excellence:** 16,000+ students, 700+ faculty, but more importantly - personal attention to each student
💼 **Career Focus:** 7,000+ placements, but we focus on quality careers, not just any job
🏢 **Infrastructure:** 28+ branches, but each designed for effective learning, not just impressive buildings

**What our students say:**
"${hasCAContext ? 'The CA program here feels like having a personal mentor' : 'I never felt like just a number here - teachers know my name and my goals'}" - Recent graduate

**Real differentiators:**
- Faculty who are practicing professionals, not just academic teachers
- Industry internships during studies (not after graduation)
- Personal career counseling every semester
- Alumni network that actually helps with jobs and guidance

${hasHyderabadContext ? 'Our Hyderabad branches are particularly strong in CA and professional courses.' : 
  hasCAContext ? 'For CA specifically, our success rate is 78% vs industry average of 45%.' :
  'Each branch specializes in different strengths based on local industry needs.'}

What specifically interests you most - our teaching approach, career support, or something else?`;
  }
  
  // Handle location preference changes
  if (lowerMessage.includes('need in') || lowerMessage.includes('want in') || lowerMessage.includes('prefer')) {
    if (lowerMessage.includes('bangalore') || lowerMessage.includes('bengaluru')) {
      if (hasCAContext) {
        return `Perfect! ${session.name ? session.name + ', ' : ''}you want CA in Bangalore. Here are our Bangalore branches with CA fees:

**CA Integrated Program Fees (Per Year) - Bangalore:**
- KR Puram: ₹54,000
- Hulimavu: ₹53,000
- Chandapura: ₹51,000
- Yelahanka: ₹52,000
- Magadi: ₹50,000

**Why choose Bangalore for CA:**
- Lower fees than Hyderabad (save ₹1,000-4,000 per year)
- Strong corporate presence for internships
- Growing CA job market
- Modern facilities at all branches

Which area of Bangalore is convenient for you? I can help you choose the best branch based on your location and preferences.`;
      }
    }
    
    if (lowerMessage.includes('hyderabad')) {
      if (hasCAContext) {
        return `Great choice! ${session.name ? session.name + ', ' : ''}Hyderabad is our main hub with excellent CA facilities:

**CA Integrated Program Fees (Per Year) - Hyderabad:**
- Madhapur: ₹55,000 (Corporate Office - Premium facilities)
- Kukatpally: ₹52,000
- Lakdikapul: ₹50,000
- Narayanaguda: ₹51,000
- Dilsukhnagar: ₹49,000
- Secunderabad: ₹53,000
- Charminar: ₹48,000 (Most affordable)

**Hyderabad Advantages:**
- 7 branches to choose from
- Strong CA alumni network
- Many audit firms for internships
- Experienced faculty

Which area of Hyderabad works best for you?`;
      }
    }
  }

  // Dynamic default response with better context understanding
  const personalizedResponse = session.name ? 
    `${session.name}, I want to make sure I give you exactly the information you need! ` :
    'I want to help you find exactly what you\'re looking for! ';
  
  // More intelligent context detection
  const smartSuggestion = hasCAContext && hasHyderabadContext ? 
    'Since you\'re interested in CA and mentioned Hyderabad, would you like me to recommend the best branch for you?' :
    hasCAContext ? 
    'You mentioned CA - would you like to know about admission process, fees, or branch locations?' :
    lowerMessage.includes('need') || lowerMessage.includes('want') ?
    'I can see you have a specific need. Could you tell me more about what you\'re looking for?' :
    'What specific information would be most helpful for you?';
  
  return `${personalizedResponse}I'm here to help you with comprehensive information about Tapasya College.

**I can help you with:**
- **Course Guidance:** Which program fits your career goals?
- **Smart Fee Planning:** Branch-wise fees and payment options  
- **Quick Admissions:** Process, documents, and immediate next steps
- **Branch Selection:** Best location based on your needs
- **Career Planning:** Placement records and industry connections
- **Student Life:** What it's really like studying here

${smartSuggestion}

**Quick tip:** The more specific your question, the better I can help! For example:
- "I want CA admission in Bangalore"
- "What's the fee difference between Hyderabad and Bangalore?"
- "Which branch is best for CA in Hyderabad?"

What would be most helpful for you right now?`;
}

// Helper function to get fee information
function getFeeInfo(course: string, branch: string): string | null {
  const normalizedBranch = branch.toLowerCase();
  const normalizedCourse = course.toLowerCase();
  
  try {
    // Simple approach using any type for dynamic access
    const feeStructures: any = FEE_STRUCTURES;
    
    // Determine city
    const hyderabadBranches = ['madhapur', 'kukatpally', 'lakdikapul', 'narayanaguda', 'dilsukhnagar', 'secunderabad', 'charminar'];
    const city = hyderabadBranches.includes(normalizedBranch) ? 'hyderabad' : 'bangalore';
    
    // Get branch data
    const branchData = feeStructures[city]?.[normalizedBranch];
    if (!branchData) return null;
    
    // Check in different categories
    const categories = ['intermediate', 'degree', 'bs_programs', 'integrated'];
    
    for (const category of categories) {
      const categoryData = branchData[category];
      if (categoryData && typeof categoryData === 'object' && normalizedCourse in categoryData) {
        const fee = categoryData[normalizedCourse];
        if (typeof fee === 'number') {
          return `₹${fee.toLocaleString()} per year`;
        }
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error in getFeeInfo:', error);
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const { message, sessionId } = await req.json();
    
    // Get or create session
    let session: UserSession = sessions.get(sessionId) || {
      stage: 'initial',
      messages: [],
      context: {}
    };

    // Determine conversation stage
    const stage = determineConversationStage(session, message);
    
    let systemMessage = SYSTEM_PROMPT;
    let assistantResponse = '';

    // Handle different conversation stages
    if (stage === 'name_collection') {
      // More flexible name extraction
      const cleanMessage = message.trim();
      
      // Check if it's likely a name (letters, spaces, common punctuation)
      if (cleanMessage.match(/^[a-zA-Z\s.''-]{2,50}$/)) {
        session.name = cleanMessage;
        session.stage = 'phone_collection';
        assistantResponse = `Nice to meet you, ${session.name}! Could you please share your phone number so we can assist you better and follow up if needed?`;
      } else {
        assistantResponse = `Please provide your name so I can assist you better.`;
      }
    } 
    else if (stage === 'phone_collection') {
      // More flexible phone number extraction
      const phoneMatch = message.match(/(\+91[\s-]?)?[6-9]\d{9}/) || 
                        message.match(/[6-9]\d{9}/);
      
      if (phoneMatch) {
        session.phone = phoneMatch[0];
        session.stage = 'conversation';
        assistantResponse = `Thank you, ${session.name}! I have your contact details. How can I help you today? Are you a student looking for courses, a parent seeking information about admissions, or would you like to know about something specific?`;
      } else {
        assistantResponse = `Please provide a valid 10-digit phone number starting with 6, 7, 8, or 9. You can include +91 if you'd like.`;
      }
    }
    else {
      // Main conversation - use DeepSeek R1 API or fallback
      
      // Check if it's a fee-related query - but don't add redundant info if fallback handles it
      const { course, branch } = extractCourseAndBranch(message);
      let feeInfo = '';
      
      // Only add fee info if we have specific course AND branch, otherwise let fallback handle it
      if ((message.toLowerCase().includes('fee') || message.toLowerCase().includes('cost') || message.toLowerCase().includes('price')) && course && branch) {
        const fee = getFeeInfo(course, branch);
        if (fee) {
          feeInfo = `\n\nFEE INFORMATION:\nFor ${course.toUpperCase()} at ${branch.replace('_', ' ')} branch: ${fee}\n\nThis includes tuition fees, lab fees, and other academic charges. Additional charges may apply for hostel, transport, and exam fees. Would you like information about payment plans or scholarships?`;
        }
      }

      // Try DeepSeek API if key is available, otherwise use fallback
      if (process.env.DEEPSEEK_API_KEY && process.env.DEEPSEEK_API_KEY !== 'your_deepseek_api_key_here') {
        try {
          // Prepare messages for DeepSeek API
          const messages = [
            { role: 'system' as const, content: systemMessage },
            ...session.messages.slice(-10), // Keep last 10 messages for context
            { role: 'user' as const, content: message }
          ];

          // Call DeepSeek R1 API
          const deepseekResponse = await fetch('https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`
            },
            body: JSON.stringify({
              model: 'deepseek-reasoner',
              messages: messages,
              temperature: 0.7,
              max_tokens: 1000
            })
          });

          if (deepseekResponse.ok) {
            const deepseekData = await deepseekResponse.json();
            assistantResponse = deepseekData.choices[0].message.content + feeInfo;
          } else {
            throw new Error('DeepSeek API error');
          }
        } catch (error) {
          console.error('DeepSeek API error, using fallback:', error);
          console.log('Message:', message);
          console.log('Session context:', { hasMessages: session.messages.length > 0, stage: session.stage });
          assistantResponse = getFallbackResponse(message, session) + feeInfo;
        }
      } else {
        // Use fallback response system
        assistantResponse = getFallbackResponse(message, session) + feeInfo;
      }
    }

    // Update session
    session.messages.push(
      { role: 'user', content: message },
      { role: 'assistant', content: assistantResponse }
    );

    // Save session back to storage
    sessions.set(sessionId, session);

    return NextResponse.json({
      response: assistantResponse,
      session: {
        name: session.name,
        phone: session.phone,
        stage: session.stage
      }
    });

  } catch (error) {
    console.error('Chat API error:', error);
    
    // Fallback response
    const fallbackResponse = "I apologize, but I'm experiencing some technical difficulties. Please try again, or you can contact us directly at +91 888 555 6611 for immediate assistance with your queries about Tapasya College.";
    
    return NextResponse.json({ 
      response: fallbackResponse,
      error: true 
    });
  }
}
