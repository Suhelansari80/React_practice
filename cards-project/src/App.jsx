import React from 'react'
import Cards from './components/Cards'
const App = () => {
  const jobOpenings = [
  {
    id: 1,
    brandLogo: "https://cdn.freebiesupply.com/images/large/2x/google-logo-transparent.png",  
    companyName: "Google",
    dayPosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Bengaluru, India"
  },
  {
    id: 2,
    brandLogo: "https://cdn.freebiesupply.com/images/large/2x/amazon-logo-transparent.png",
    companyName: "Amazon",
    dayPosted: "2 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Hyderabad, India"
  },
  {
    id: 3,
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg/2560px-Meta_Platforms_Inc._logo_%28cropped%29.svg.png",
    companyName: "Meta",
    dayPosted: "10 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Remote, India"
  },
  {
    id: 4,
    brandLogo: "https://cdn.freebiesupply.com/images/large/2x/apple-logo-transparent.png",
    companyName: "Apple",
    dayPosted: "3 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Mumbai, India"
  },
  {
    id: 5,
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png",
    companyName: "Netflix",
    dayPosted: "1 week ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hour",
    location: "Remote"
  },
  {
    id: 6,
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/2560px-Microsoft_logo_%282012%29.svg.png",
    companyName: "Microsoft",
    dayPosted: "4 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Pune, India"
  },
  {
    id: 7,
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png",
    companyName: "Tesla",
    dayPosted: "2 months ago",
    post: "Automation Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Bengaluru, India"
  },
  {
    id: 8,
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/1075px-IBM_logo.svg.png",
    companyName: "IBM",
    dayPosted: "8 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Kolkata, India"
  },
  {
    id: 9,
    brandLogo: "https://cdn.freebiesupply.com/logos/large/2x/oracle-1-logo-png-transparent.png",
    companyName: "Oracle",
    dayPosted: "6 weeks ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Noida, India"
  },
  {
    id: 10,
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Logo-nvidia-transparent-PNG.png",
    companyName: "NVIDIA",
    dayPosted: "9 days ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Remote, India"
  }
];



  return (
    <div className='parent'>
     {jobOpenings.map((elem) => (
  <Cards
    key={elem.id}
    company={elem.companyName}
    dayposted={elem.dayPosted}
    post={elem.post}
    brandLogo={elem.brandLogo}
    pay={elem.pay}
    tag1={elem.tag1}
    tag2={elem.tag2}
  />
))}

        
    
      
    </div>
  )
}

export default App
