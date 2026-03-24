import MeetPay from './MeetPay.png';
import userprofilepic1 from './userprofilepic1.webp';
import Headersmall from './Headersmall.png';
import Movie from './Movie.png';
import Shopping from './Shopping.png';
import Cafe from './Cafe.png';
import Gaming from './Gaming.png';
import Travel from './Travel.png';
import Clubbing from './Clubbing.png';
import Companion1 from './Companion1.jpg';
import Companion2 from './Companion2.jpg';
import Companion3 from './Companion3.webp';
import Companion4 from './Companion4.webp';
import Companion5 from './Companion5.jpg';
import Companion6 from './Companion6.jpeg';
import Companion7 from './Companion7.jpg';
import Companion8 from './Companion8.webp';
import Companion9 from './Companion9.jpg';
import Companion10 from './Companion10.webp';
import Header1 from './Header1.png';
import HomeBottom from './HomeBottom.png';
import Aboutimage from './Aboutimage.jpg';
import Contactimg from './Contactimg.jpg';
import Editableprofile from './Editableprofile.png';
export const assets ={
    MeetPay,
    userprofilepic1,
    Header1,
    Headersmall,
    HomeBottom,
    Aboutimage,
    Contactimg,
    Editableprofile
}

export const categoriesData = [
    {
        category: 'Shopping',
        image: Shopping
    },
    {
        category: 'Travel',
        image:Travel
    },
    {
        category: 'Cafe Hopping',
        image: Cafe
    },
    {
        category: 'Gaming',
        image: Gaming
    },
    {
        category: 'Movie',
        image: Movie
    },
     {
        category: 'Clubbing',
        image: Clubbing
    }
]

export const companionData= [{
    _id: 'Companion1',
    name: 'Tina Sharma',
    image: Companion1,
    category: 'Shopping',
    age: 24,
    charges: 300,
    rating: 4.8,
    about: `Hi, I am Tina. I love shopping and meeting new people. Let's explore the best shopping spots together!`,
    city: "Delhi"
},
{
    _id: 'Companion2',
    name: 'Rohit Malhotra',
    image: Companion2,
    category: 'Cafe Hopping',
    age: 22,
    charges: 250,
    rating: 4.6,
    about: 'Coffee dates and deep conversations are my thing. Let’s find the best cafés in town!',
    city: 'Mumbai'
  },
  {
    _id: 'Companion3',
    name: 'Riya Kapoor',
    image: Companion3,
    category: 'Movie',
    age: 26,
    charges: 400,
    rating: 4.9,
    about: 'Movie buff who loves discussing plots and characters after the show!',
    city: 'Bangalore'
  },
   {
    _id: 'Companion4',
    name: 'Aman Khanna',
    image: Companion4,
    category: 'Travel',
    age: 28,
    charges: 500,
    rating: 4.8,
    about: 'New places? New adventures! count me in for your next trip.',
    city: 'Gurgaon'
  },
   {
    _id: 'Companion5',
    name: 'Dev Singh',
    image: Companion5,
    category: 'Clubbing',
    age: 25,
    charges: 350,
    rating: 4.9,
    about: 'Music festivals, indie gigs, and late-night parties are my scene.',
    city: 'Jaipur'
  },
  {
    _id: "Companion6",
    name: "Neha Gupta",
    image: Companion6,
    category: "Gaming",
    age: 26,
    charges: 150,
    rating: 4.2,
    about: "Morning walks, evening strolls, and good company — that’s my vibe.",
    city: "Pune"
  },
   {
    _id: "Companion7",
    name: "Simran Kaur",
    image: Companion7,
    category: "Shopping",
    age: 24,
    charges: 200,
    rating: 4.2,
    about: "you + me = Shopping spree!",
    city: "Bangalore"
  },
  {
    _id: "Companion8",
    name: "Ananya Verma",
    image: Companion8,
    category: "Cafe Hopping",
    age: 22,
    charges: 250,
    rating: 4.6,
    about: "Coffee dates and deep conversations are my thing. Let’s find the best cafés in town!",
    city: "Mumbai"
  },
  {
    _id: "Companion9",
    name: "Kunal Mehta",
    image: Companion9,
    category: "Gaming",
    age: 24,
    charges: 220,
    rating: 4.4,
    about: "Table tennis and badminton are my specialty.",
    city: "Ahmedabad"
  },
  {
    _id: "Companion10",
    name: "Arjun Patel",
    image: Companion10,
    category: "Shopping",
    age: 27,
    charges: 150,
    rating: 4.7,
    about: "I know all the best markets and malls — let’s shop smart!",
    city: "Surat"
  }
]