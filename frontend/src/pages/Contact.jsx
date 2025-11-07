import React from "react";
import Title from "../components/Title";

const Contact = () => {
  // ✅ Data 5 orang (ganti sesuai data asli kamu)
  const teamMembers = [
    {
      id: 1,
      name: "Dea Ais Renata",
      nim: "24050974073",
      ig: "deaaiss",
      img: "../team/Dea.jpg",
    },
    {
      id: 2,
      name: "Muhammad Syamil Atillah",
      nim: "24050974077",
      ig: "syamlah._",
      img: "../team/Syamil.png",
    },
    {
      id: 3,
      name: "Mikhael Yuli A.E.P",
      nim: "24050974086",
      ig: "myeap29",
      img: "../team/MikhaelYuli.png",
    },
    {
      id: 4,
      name: "Putri Nabilah",
      nim: "24050974088",
      ig: "ptrnabilah",
      img: "../team/PutriNabilah.png",
    },
    {
      id: 5,
      name: "Sanfinatul Latifah",
      nim: "24050974093",
      ig: "sfinalth_",
      img: "../team/Safinatul.png",
    },
  ];

  return (
    <div className="pb-20 border-t">
      {/* 🔹 Judul */}
      <div className="pt-10 text-2xl text-center">
        <Title text1={"OUR"} text2={"TEAM"} />
      </div>

      {/* 👥 Grid Foto Anggota */}
      <div className="grid grid-cols-1 gap-10 px-6 mt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="flex flex-col items-center p-4 transition-all duration-500 border rounded-2xl hover:shadow-xl hover:-translate-y-1"
          >
            <img
              src={member.img}
              alt={member.name}
              className="object-cover w-40 h-40 rounded-full shadow-md"
            />
            <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
            <p className="text-gray-600">{member.nim}</p>
            <a
              href={`https://instagram.com/${member.ig}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 transition-all duration-300 hover:text-pink-700"
            >
              @{member.ig}
            </a>
          </div>
        ))}
      </div>

      {/* 🏫 Deskripsi di bawah foto */}
      
    </div>
  );
};

export default Contact;
