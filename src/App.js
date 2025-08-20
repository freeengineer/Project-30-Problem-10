import { EllipsisVerticalIcon } from "@heroicons/react/20/solid";
import { useState } from "react";

// Card bileşenine eklenmesi gereken prop'lar:
// 1. Card'da aşağıdaki propları kullanarak dinamik yapı oluşturun:
//    - username: Kullanıcı adı
//    - avatarUrl: Kullanıcı avatarının URL'si
//    - timestamp: Gönderi tarihi ve saati
//    - content: Kartın içinde yer alacak metin içeriği
// 2. Tailwind kullanarak aşağıdaki değişiklikleri yapın:
//    - Her bir kartın köşe kenarlarını (border-radius) farklı değerler ile test edin (örneğin: rounded-lg, rounded-xl, rounded-full).
//    - Kullanıcının avatarının etrafına border ekleyin ve hover durumunda rengini değiştirin (örneğin: border-gray-300 hover:border-indigo-500).
//    - Kartın içerik kısmına arka plan gradyanı ekleyin (örneğin: bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100).
// 3. CardButton bileşenini düzenleyerek buton hover sırasında dönecek (rotate) şekilde animasyon ekleyin.

function Card({ username, avatarUrl, time, content }) {
  return (
    <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8 ">
      <div className="bg-gradient-to-r from-emerald-700 via-emerald-400 to-emerald-100 sm:rounded-3xl sm:shadow ">
        <div className="px-4 py-5 sm:px-6">
          <div className="flex space-x-3">
            <div className="flex-shrink-0">
              <img
                className="h-10 w-10 rounded-full border-2 hover:border-emerald-500 "
                src={avatarUrl}
                alt={`${username} avatar`}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white">
                <a href="#" className="hover:underline">
                  {username}
                </a>
              </p>
              <p className="text-sm text-white">
                <a href="#" className="hover:underline">
                  {time}
                </a>
              </p>
            </div>
            <CardButton />
          </div>
        </div>
        <div className="px-4 pb-5 sm:p-6 sm:pt-0 text-white">
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
}

function CardButton() {
  return (
    <div className="flex flex-shrink-0 self-center">
      <div as="div" className="relative inline-block text-left">
        <div>
          <div className="-m-2 flex items-center rounded-full p-2 text-gray-400 hover:text-gray-600 transition-transform duration-300 hover:rotate-90 hover:scale-150 ">
            <span className="sr-only">Açık opsiyonlar</span>
            <EllipsisVerticalIcon className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="grid items-center my-30">
      <Card
        username="Chelsea Hagon"
        avatarUrl="https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        time="9 Aralık saat 11:43"
        content="The latest Reactjs, React 19.1.0, was already released in March. We'll talk about what has been enhanced and what's newly included. Along with that, we’ll talk about the major updates introduced in React 19. This release comes with fresh changes, bringing a number of updates worth trying out. The latest version offers performance improvements and a better developer experience. It introduces server components and adds new hook actions, a new API, and a wealth of new features aimed at developers.

Some of these features are still in experimental mode. Here’s a top-level overview of what React’s latest version brings for developers."
      />
      <Card
        username="Namık Korona"
        avatarUrl="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        time="16 Nisan Saat 14:28"
        content="JavaScript, a cornerstone of web development, has evolved significantly since its inception. The latest version, ES2023, introduces a suite of new features aimed at enhancing the language's flexibility and developer experience. Here's a quick overview of what ES2023 brings to the table.These updates, alongside the ongoing evolution of JavaScript through the TC39 proposal process and growing browser support, ensure JavaScript remains a robust, versatile language for web developers. "
      />
    </div>
  );
}
