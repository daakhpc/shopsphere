
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../hooks/useAppContext';
import { generateDescription } from '../../services/geminiService';
import Spinner from '../../components/Spinner';

const AdminAddProductPage: React.FC = () => {
  const { addProduct } = useAppContext();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [aiKeywords, setAiKeywords] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct = {
      name,
      category,
      price: parseFloat(price),
      description,
      imageUrl: imageUrl || `https://picsum.photos/seed/${name.replace(/\s/g, '')}/400/400`,
    };
    addProduct(newProduct);
    navigate('/admin/products');
  };

  const handleGenerateDescription = async () => {
    if (!name && !aiKeywords) {
        alert("Please enter a product name or some keywords to generate a description.");
        return;
    }
    setIsGenerating(true);
    try {
        const generatedDesc = await generateDescription(name, aiKeywords);
        setDescription(generatedDesc);
    } catch(error) {
        console.error(error);
        alert("Failed to generate description.");
    } finally {
        setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
            <input type="text" id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
          </div>
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price (INR)</label>
          <input type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
        </div>
        <div>
          <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">Image URL (Optional)</label>
          <input type="text" id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
           <p className="text-xs text-gray-500 mt-1">If left blank, a random image will be generated based on the product name.</p>
        </div>
        
        <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">AI Description Generator</h3>
            <p className="text-sm text-blue-700 mb-4">Enter some keywords to let AI create a compelling description for your product.</p>
            <div>
                <label htmlFor="aiKeywords" className="block text-sm font-medium text-gray-700">Keywords</label>
                <input type="text" id="aiKeywords" placeholder="e.g., comfortable, long-lasting, stylish" value={aiKeywords} onChange={(e) => setAiKeywords(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
            </div>
            <button type="button" onClick={handleGenerateDescription} disabled={isGenerating} className="mt-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400">
                {isGenerating && <Spinner size="sm" />}
                <span className={isGenerating ? 'ml-2' : ''}>Generate with AI</span>
            </button>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
          <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={5} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required></textarea>
        </div>
        <div className="flex justify-end space-x-4">
            <button type="button" onClick={() => navigate('/admin/products')} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg transition-colors">
                Cancel
            </button>
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Add Product
            </button>
        </div>
      </form>
    </div>
  );
};

export default AdminAddProductPage;
