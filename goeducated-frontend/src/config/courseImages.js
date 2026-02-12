// Import all available course images
import courseThumb1 from "../assets/img/Bg/course/8th Foundation Course.png";
import courseThumb2 from "../assets/img/Bg/course/9th Foundation Course.png";
import courseThumb3 from "../assets/img/Bg/course/10th Foundation Course.png";
import courseThumb4 from "../assets/img/Bg/course/AI+ Customer Service™.png";
import courseThumb5 from "../assets/img/Bg/course/AI+ Everyone™.png";
import courseThumb6 from "../assets/img/Bg/course/AI+ Executive™.png";
import courseThumb7 from "../assets/img/Bg/course/AI+ Foundation™.png";
import courseThumb9 from "../assets/img/Bg/course/AI+ Prompt Engineer Level.png";
import courseThumb10 from "../assets/img/Bg/course/AI+ Security Level 3.png";
import courseThumb11 from "../assets/img/Bg/course/CET Crash Course (KCET).png";
import courseThumb12 from "../assets/img/Bg/course/CET Intensive (KCET).png";
import courseThumb13 from "../assets/img/Bg/course/CET Plus (KCET).png";
import courseThumb14 from "../assets/img/Bg/course/Chartered Wealth Manager (CWM).png";
import courseThumb15 from "../assets/img/Bg/course/IIT - JEE Achiever Integrated Batch.png";
import courseThumb16 from "../assets/img/Bg/course/IIT - JEE Achiever Regular Batch.png";
import courseThumb17 from "../assets/img/Bg/course/IIT - JEE Main Plus.png";
import courseThumb18 from "../assets/img/Bg/course/Medical Excel (NEET).png";
import courseThumb19 from "../assets/img/Bg/course/NEET Crash Course (NEET).png";
import courseThumb20 from "../assets/img/Bg/course/NEET Plus (NEET).png";
import courseThumb21 from "../assets/img/Bg/course/NEET Repeaters (NEET).png";
import courseThumb22 from "../assets/img/Bg/course/Online B.A..png";
import courseThumb23 from "../assets/img/Bg/course/Online B.B.A Plus.png";
import courseThumb24 from "../assets/img/Bg/course/Online B.B.A Plus-1.png";
import courseThumb25 from "../assets/img/Bg/course/Online B.B.A.png";
import courseThumb26 from "../assets/img/Bg/course/Online B.C.A Plus.png";
import courseThumb27 from "../assets/img/Bg/course/Online B.C.A.png";

// Create a mapping object for course names to images
export const courseImageMap = {
    // Foundation Courses
    "8th Foundation Course": courseThumb1,
    "9th Foundation Course": courseThumb2,
    "10th Foundation Course": courseThumb3,

    // AI Courses
    "AI+ Customer Service™": courseThumb4,
    "AI+ Everyone™": courseThumb5,
    "AI+ Executive™": courseThumb6,
    "AI+ Foundation™": courseThumb7,
    "AI+ Prompt Engineer Level": courseThumb9,
    "AI+ Security Level 3": courseThumb10,

    // CET Courses
    "CET Crash Course (KCET)": courseThumb11,
    "CET Intensive (KCET)": courseThumb12,
    "CET Plus (KCET)": courseThumb13,

    // Professional Courses
    "Chartered Wealth Manager (CWM)": courseThumb14,
    "Certified Management Accountant (CMA)": courseThumb15,
    "Certified Public Accountant (CPA)": courseThumb16,
    "Chartered Portfolio Manager (CPM)": courseThumb17,

    // IIT-JEE Courses
    "IIT - JEE Achiever Integrated Batch": courseThumb15,
    "IIT - JEE Achiever Regular Batch": courseThumb16,
    "IIT - JEE Main Plus": courseThumb17,

    // NEET Courses
    "Medical Excel (NEET)": courseThumb18,
    "NEET Crash Course (NEET)": courseThumb19,
    "NEET Plus (NEET)": courseThumb20,
    "NEET Repeaters (NEET)": courseThumb21,

    // Online Degree Courses
    "Online B.A.": courseThumb22,
    "Online B.B.A Plus": courseThumb23,
    "Online B.B.A Plus-1": courseThumb24,
    "Online B.B.A": courseThumb25,
    "Online B.C.A Plus": courseThumb26,
    "Online B.C.A": courseThumb27,

    // Additional courses
    "Pre Uni Plus (KCET)": courseThumb3,
    "Chartcard Real Estate Professional (CREP)": courseThumb14,
    "Chartcard Trust & Estate": courseThumb15,
};

// Fallback images array for courses not in the map
export const fallbackImages = [
    courseThumb1, courseThumb2, courseThumb3, courseThumb4,
    courseThumb5, courseThumb6, courseThumb7, courseThumb9,
    courseThumb10, courseThumb11, courseThumb12, courseThumb13,
    courseThumb14, courseThumb15, courseThumb16, courseThumb17,
    courseThumb18, courseThumb19, courseThumb20, courseThumb21,
    courseThumb22, courseThumb23, courseThumb24, courseThumb25,
    courseThumb26, courseThumb27
];

// Helper function to get course image
export const getCourseImage = (courseName, courseId, index = 0) => {
    // First try to find by exact course name
    if (courseImageMap[courseName]) {
        return courseImageMap[courseName];
    }

    // If not found, try partial matching
    const matchedCourse = Object.keys(courseImageMap).find(key =>
        courseName.toLowerCase().includes(key.toLowerCase()) ||
        key.toLowerCase().includes(courseName.toLowerCase())
    );

    if (matchedCourse) {
        return courseImageMap[matchedCourse];
    }

    // Fallback to index-based
    return fallbackImages[index % fallbackImages.length];
};