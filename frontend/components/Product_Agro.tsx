import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Package } from 'lucide-react'
import '../styles/ProductAgro.css'
import { useAgroStore, type Product } from '../store/zustand';
import { stringify } from 'querystring';
import { useLanguage } from '../contexts/LanguageContext_Fixed';

export default function Product_Agro() {
    const { t } = useLanguage();
    const [open, setOpen] = useState<boolean>(false);
    const addProduct = useAgroStore((state) => state.addProduct);

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState<number | ''>('');
    const [region, setRegion] = useState('');
    const [farmer, setFarmer] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            setImageUrl(String(reader.result));
        };
        reader.readAsDataURL(file);
    };

    const handleAdd = () => {
        if (!name.trim() || !price || Number(price) <= 0) {
            alert(t('product.alertName'));
            return;
        }

        if (!imageUrl) {
            alert(t('product.alertImage'));
            return;
        }

        const newProduct: Product = {
            id: Date.now().toString(),
            name: name.trim(),
            price: Number(price),
            unit:'кг',
            region: region || t('marketplace.region'),
            image: imageUrl,
            description: description || '',
            farmer: farmer || t('marketplace.farmer'),
        };

        addProduct(newProduct);
        setName('');
        setDescription('');
        setPrice('');
        setRegion('');
        setFarmer('');
        setImageUrl('');
        setOpen(false);
    };

    return (
        <AnimatePresence>
            {open ? (
                <motion.div 
                    className="overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.div 
                        className="form-group"
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 50 }}
                        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <motion.div 
                            className="form-header"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                        >
                            <Package className="form-icon" />
                            <h2 className="form-title">{t('product.addProduct')}</h2>
                        </motion.div>

                        <motion.label 
                            className="form_name" 
                            htmlFor="productName"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                        >
                            {t('product.name')}
                        </motion.label>
                        <motion.input
                            className="form_text"
                            type="text"
                            id="productName"
                            name="productName"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.25, duration: 0.5 }}
                            whileFocus={{ scale: 1.02, borderColor: '#22c55e' }}
                        />

                        <motion.label 
                            className="form_product" 
                            htmlFor="productDescription"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            {t('product.description')}
                        </motion.label>
                        <motion.textarea
                            className="form_productText"
                            id="productDescription"
                            name="productDescription"
                            rows={4}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.35, duration: 0.5 }}
                            whileFocus={{ scale: 1.02, borderColor: '#22c55e' }}
                        />

                        <motion.label 
                            className="form_price" 
                            htmlFor="productPrice"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                        >
                            {t('product.price')}
                        </motion.label>
                        <motion.input
                            className="form_price"
                            type="number"
                            id="productPrice"
                            name="productPrice"
                            value={price}
                            onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.45, duration: 0.5 }}
                            whileFocus={{ scale: 1.02, borderColor: '#22c55e' }}
                        />

                        <motion.label 
                            className="form_region" 
                            htmlFor="productRegion"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                        >
                            {t('product.region')}
                        </motion.label>
                        <motion.input
                            className="form_text"
                            type="text"
                            id="productRegion"
                            name="productRegion"
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.55, duration: 0.5 }}
                            whileFocus={{ scale: 1.02, borderColor: '#22c55e' }}
                        />

                        <motion.label 
                            className="form_farmer" 
                            htmlFor="productFarmer"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                        >
                            {t('product.farmer')}
                        </motion.label>
                        <motion.input
                            className="form_text"
                            type="text"
                            id="productFarmer"
                            name="productFarmer"
                            value={farmer}
                            onChange={(e) => setFarmer(e.target.value)}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.65, duration: 0.5 }}
                            whileFocus={{ scale: 1.02, borderColor: '#22c55e' }}
                        />

                        <motion.label 
                            className="form_image" 
                            htmlFor="productImage"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7, duration: 0.5 }}
                        >
                            {t('product.image')}
                        </motion.label>
                        {imageUrl && (
                            <motion.div 
                                className="image-preview"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.75, duration: 0.5 }}
                            >
                                <img className='img_preview' src={imageUrl} alt="preview" />
                            </motion.div>
                        )}
                        <motion.input 
                            className="form_btn" 
                            type="file" 
                            id="productImage" 
                            name="productImage" 
                            accept="image/*" 
                            onChange={handleFileChange}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                        />

                        <motion.div 
                            className="form-actions"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.5 }}
                        >
                            <motion.button
                                className="btnAdd"
                                type="button"
                                onClick={handleAdd}
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Plus size={18} />
                                {t('product.addButton')}
                            </motion.button>
                            <motion.button
                                className="btnClose"
                                type="button"
                                onClick={() => setOpen(false)}
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                            >
                                <X size={18} />
                                {t('product.closeButton')}
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            ) : (
                <motion.button 
                    className="btnOpen" 
                    onClick={() => setOpen(true)}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                >
                    <Plus size={20} />
                    {t('product.addProduct')}
                </motion.button>
            )}
        </AnimatePresence>
    )
}