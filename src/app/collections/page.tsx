"use client";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import Link from "next/link";

type CollectionInfo = { id: number; name: string; url: string; description?: string | null };
type Collection = { id: number; type: number; info: CollectionInfo };

async function fetchCollections(): Promise<Collection[]> {
  const res = await api.get("/Collection");
  return res.data?.data ?? [];
}

export default function CollectionsPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["collections"], queryFn: fetchCollections });

  if (isLoading) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Koleksiyonlar yükleniyor...</p>
      </div>
    </div>
  );
  
  if (error)
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <p className="text-red-600 font-semibold mb-4">Liste yüklenemedi</p>
          <button 
            onClick={() => location.reload()} 
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Yeniden dene
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full object-cover" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3b82f6" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <rect x="50" y="50" width="80" height="60" rx="8" fill="#3b82f6" opacity="0.3"/>
          <rect x="170" y="80" width="80" height="60" rx="8" fill="#8b5cf6" opacity="0.3"/>
          <rect x="290" y="110" width="80" height="60" rx="8" fill="#06b6d4" opacity="0.3"/>
        </svg>
      </div>
      <div className="relative max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Koleksiyonlar</h1>
          <p className="text-gray-600">Koleksiyonlarınızı yönetin ve düzenleyin</p>
        </div>
        
                 {(!data || data.length === 0) && (
           <div className="bg-white rounded-xl shadow-lg p-12 text-center">
             <div className="max-w-xs mx-auto mb-6">
               <svg className="w-full h-auto" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
                 <rect x="50" y="60" width="200" height="120" rx="12" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2"/>
                 <rect x="70" y="80" width="160" height="8" rx="4" fill="#cbd5e1"/>
                 <rect x="70" y="100" width="120" height="8" rx="4" fill="#e2e8f0"/>
                 <rect x="70" y="120" width="140" height="8" rx="4" fill="#e2e8f0"/>
                 <rect x="70" y="140" width="100" height="8" rx="4" fill="#cbd5e1"/>
                 <circle cx="150" cy="40" r="20" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="3"/>
                 <path d="M150 30 L150 50 M140 40 L160 40" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round"/>
               </svg>
             </div>
             <h3 className="text-xl font-semibold text-gray-900 mb-2">Henüz koleksiyon yok</h3>
             <p className="text-gray-500">Koleksiyonlar eklendiğinde burada görünecek</p>
           </div>
         )}
        
                 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
           {data?.map((c) => (
             <div key={c.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-20 h-20 transform translate-x-6 -translate-y-6">
                 <div className="w-full h-full bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full"></div>
               </div>
               <div className="flex items-center justify-between mb-4 relative">
                 <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg">
                   {c.info?.name.charAt(0).toUpperCase()}
                 </div>
                 <div className="flex items-center space-x-2">
                   <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                   <div className="text-sm text-gray-500">#{c.id}</div>
                 </div>
               </div>
              
              <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                {c.info?.name}
              </h2>
              
              <p className="text-gray-600 mb-4 line-clamp-2">
                {c.info?.description || "Koleksiyon açıklaması bulunmuyor"}
              </p>
              
                             <div className="flex items-center justify-between">
                 <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full flex items-center">
                   <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                   </svg>
                   {c.info?.url}
                 </span>
                 <Link 
                   href={`/collections/${c.id}/edit`} 
                   className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium text-sm shadow-lg hover:shadow-xl group-hover:scale-105 transform flex items-center space-x-2"
                 >
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                   </svg>
                   <span>Düzenle</span>
                 </Link>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


