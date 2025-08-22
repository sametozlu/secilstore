"use client";
import { useEffect, useMemo, useState } from "react";
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { api } from "@/lib/api";
import { useCollectionEditStore, CollectionItem } from "@/store/collectionEdit";
import Link from "next/link";
import { use } from "react";

function SortableRow({ item }: { item: CollectionItem; index: number }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  } as React.CSSProperties;

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className="flex items-center justify-between border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-all duration-200 group"
    >
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
          {item.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="font-semibold text-gray-900">{item.name}</div>
          <div className="text-sm text-gray-600 flex items-center space-x-2">
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
              {item.category}
            </span>
            <span className="text-green-600 font-semibold">{item.price.toFixed(2)}₺</span>
          </div>
        </div>
      </div>
      <button 
        className="cursor-grab p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-200 group-hover:bg-gray-50" 
        {...attributes} 
        {...listeners}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
        </svg>
      </button>
    </div>
  );
}

export default function EditCollectionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const sensors = useSensors(useSensor(PointerSensor));
  const { items, setItems, filter, setFilter, reset } = useCollectionEditStore();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/Collection/${id}`)
      .then((res) => setItems(res.data?.data?.items ?? []))
      .catch(() => setError("Veri yüklenemedi"))
      .finally(() => setLoading(false));
    return () => reset();
  }, [id, reset, setItems]);

  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [category, setCategory] = useState<string>("");

  const filtered = useMemo(() => {
    const v = filter.trim().toLowerCase();
    const min = Number(minPrice) || 0;
    const max = Number(maxPrice) || Number.POSITIVE_INFINITY;
    return items
      .filter((i) => (v ? i.name.toLowerCase().includes(v) || i.category.toLowerCase().includes(v) : true))
      .filter((i) => (category ? i.category === category : true))
      .filter((i) => i.price >= min && i.price <= max);
  }, [items, filter, minPrice, maxPrice, category]);

  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!active?.id || !over?.id || active.id === over.id) return;
    const oldIndex = items.findIndex((i) => i.id === active.id);
    const newIndex = items.findIndex((i) => i.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;
    const moved = arrayMove(items, oldIndex, newIndex);
    setItems(moved);
  }

  async function onSave() {
    // İstenen akış: isteği modalla göster
    setShowModal(true);
  }

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Yükleniyor...</p>
      </div>
    </div>
  );
  
  if (error) return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center">
      <div className="text-center">
        <div className="text-red-600 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <p className="text-red-600 font-semibold">{error}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full object-cover" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
          <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="2" fill="#3b82f6"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#dots)" opacity="0.3"/>
        </svg>
      </div>
      <div className="relative max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Koleksiyon Düzenle</h1>
              <p className="text-gray-600 mt-1">Ürünleri sürükleyerek sıralayın ve filtreleyin</p>
            </div>
            <div className="flex gap-3">
              <Link 
                href="/collections" 
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-medium"
              >
                Vazgeç
              </Link>
              <button 
                onClick={onSave} 
                disabled={saving} 
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl disabled:opacity-50"
              >
                {saving ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Kaydediliyor...</span>
                  </div>
                ) : (
                  "Kaydet"
                )}
              </button>
            </div>
          </div>
          {saved && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-green-800 font-medium">Değişiklikler kaydedildi!</span>
              </div>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filtreler</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Arama</label>
              <input 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)} 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200" 
                placeholder="Ürün adı veya kategori ara..." 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)} 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Hepsi</option>
                <option value="Üst">Üst</option>
                <option value="Alt">Alt</option>
                <option value="Elbise">Elbise</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Fiyat</label>
              <input 
                value={minPrice} 
                onChange={(e) => setMinPrice(e.target.value)} 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200" 
                placeholder="0" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Fiyat</label>
              <input 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(e.target.value)} 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200" 
                placeholder="∞" 
              />
            </div>
          </div>
        </div>

        {/* Products List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Ürünler ({filtered.length})</h2>
            <div className="text-sm text-gray-600">
              Sürükleyerek sıralayın
            </div>
          </div>
          
          <DndContext sensors={sensors} onDragEnd={onDragEnd}>
            <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-3">
                                 {filtered.length === 0 ? (
                   <div className="text-center py-12">
                     <div className="max-w-xs mx-auto mb-6">
                       <svg className="w-full h-auto" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
                         <rect x="50" y="80" width="200" height="100" rx="12" fill="#fef3f2" stroke="#fecaca" strokeWidth="2"/>
                         <circle cx="150" cy="130" r="25" fill="#fee2e2"/>
                         <path d="M140 120 L160 140 M160 120 L140 140" stroke="#dc2626" strokeWidth="3" strokeLinecap="round"/>
                         <rect x="80" y="50" width="140" height="20" rx="10" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1"/>
                         <circle cx="190" cy="60" r="8" fill="#e5e7eb"/>
                         <path d="M195 65 L205 75" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round"/>
                       </svg>
                     </div>
                     <h3 className="text-lg font-semibold text-gray-900 mb-2">Ürün bulunamadı</h3>
                     <p className="text-gray-500">Filtreleme kriterlerinizi değiştirerek tekrar deneyin</p>
                   </div>
                 ) : (
                  filtered.map((item, idx) => (
                    <SortableRow key={item.id} item={item} index={idx} />
                  ))
                )}
              </div>
            </SortableContext>
          </DndContext>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Gönderilecek İstek</h3>
                <p className="text-gray-600 mt-1">Bu istek sunucuya gönderilecek</p>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              <pre className="text-sm overflow-auto max-h-96 bg-gray-50 p-4 rounded-lg border border-gray-200 font-mono">
                {JSON.stringify({ 
                  url: `/Collection/${id}`, 
                  method: "PUT", 
                  body: { items } 
                }, null, 2)}
              </pre>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button 
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-medium"
                onClick={() => setShowModal(false)}
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


