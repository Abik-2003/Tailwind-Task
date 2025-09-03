// CoursesSection.jsx
import React from 'react';
import java from '../assets/java.jpg';
import python from '../assets/pythds.jpg';
import react from '../assets/react3.png';
const courses = [
    {
        id: 1,
        image: java,
        tags: ['Java', 'PHP'],
        title: 'Java and PHP',
        duration: '27h',
        price: 350,
    },
    {
        id: 2,
        image: python,
        tags: ['Python', 'Data Science'],
        title: 'Python for Data Science',
        duration: '40h',
        price: 400,
    },
    {
        id: 3,
        image: react,
        tags: ['Web', 'React'],
        title: 'React Development Bootcamp',
        duration: '35h',
        price: 300,
    },
];

const CourseCard = ({ course }) => (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300 overflow-hidden flex flex-col">

        <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
        <div className="p-5 flex flex-col flex-grow">
            <div className="space-x-2 mb-3">
                {course.tags.map((tag, idx) => (
                    <span
                        key={idx}
                        className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded"
                    >
                        {tag}
                    </span>
                ))}
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{course.title}</h3>
            <div className="flex justify-between text-gray-500 text-sm mb-4">
                <span className="flex items-center gap-1">
                    <i className="far fa-clock"></i> {course.duration}
                </span>

            </div>
            <div className="text-xl font-semibold text-gray-900 mb-5">${course.price}</div>
            <button className="mx-auto bg-yellow-400 hover:bg-[#1b3461] text-[#1b3461] hover:text-white font-bold py-2 px-4 rounded-full 
      transition transform hover:-translate-y-1 hover:shadow-md">

                Learn More
            </button>
        </div>
    </div>
);

const CoursesSection = () => (
    <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-extrabold text-[#15346d] mb-8 text-center">Our Courses</h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map(course => (
                <CourseCard key={course.id} course={course} />
            ))}
        </div>
    </section>
);

export default CoursesSection;
