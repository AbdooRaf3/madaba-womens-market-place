import type { User, Seller, Product, Order, Review, Customer } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    if (!img) {
        // Fallback for safety, though this shouldn't happen if all images are defined
        return {
            id: 'fallback',
            description: 'Fallback image',
            imageUrl: 'https://picsum.photos/seed/fallback/400/400',
            imageHint: 'placeholder'
        };
    }
    return img;
};

export const mockUsers: User[] = [
  { id: 'user-admin', name: 'Admin Alia', email: 'admin@sayidaty.com', avatar: getImage('avatar-admin').imageUrl, role: 'admin' },
  { id: 'user-seller-1', name: 'Fatima\'s Boutique', email: 'fatima@sayidaty.com', avatar: getImage('avatar-seller-1').imageUrl, role: 'seller' },
  { id: 'user-seller-2', name: 'Nora\'s Creations', email: 'nora@sayidaty.com', avatar: getImage('avatar-seller-2').imageUrl, role: 'seller' },
  { id: 'user-customer-1', name: 'Sara', email: 'sara@email.com', avatar: getImage('avatar-customer-1').imageUrl, role: 'customer' },
  { id: 'user-customer-2', name: 'Layla', email: 'layla@email.com', avatar: getImage('avatar-customer-2').imageUrl, role: 'customer' },
];

export const mockSellers: Seller[] = [
  { id: 'seller-1', name: 'Fatima\'s Boutique', phone: '123-456-7890', bio: 'Handmade crafts and fashion from the heart.', avatar: getImage('avatar-seller-1').imageUrl, status: 'active', createdAt: new Date('2023-01-15') },
  { id: 'seller-2', name: 'Nora\'s Creations', phone: '234-567-8901', bio: 'Unique jewelry and accessories for the modern woman.', avatar: getImage('avatar-seller-2').imageUrl, status: 'active', createdAt: new Date('2023-02-20') },
  { id: 'seller-3', name: 'Aisha\'s Kitchen', phone: '345-678-9012', bio: 'Delicious homemade pastries and sweets.', avatar: getImage('avatar-seller-1').imageUrl, status: 'pending', createdAt: new Date('2023-03-10') },
];

export const mockReviews: Review[] = [
    { id: 'rev-1', productId: 'prod-1', customerId: 'cust-1', customerName: 'Sara', customerAvatar: getImage('avatar-customer-1').imageUrl, rating: 5, comment: 'Absolutely beautiful handbag! The quality is amazing.', createdAt: new Date('2023-04-01') },
    { id: 'rev-2', productId: 'prod-1', customerId: 'cust-2', customerName: 'Layla', customerAvatar: getImage('avatar-customer-2').imageUrl, rating: 4, comment: 'Very stylish and well-made. A bit smaller than I expected.', createdAt: new Date('2023-04-02') },
    { id: 'rev-3', productId: 'prod-2', customerId: 'cust-1', customerName: 'Sara', customerAvatar: getImage('avatar-customer-1').imageUrl, rating: 5, comment: 'This necklace is so elegant. I get compliments every time I wear it.', createdAt: new Date('2023-04-05') },
    { id: 'rev-4', productId: 'prod-6', customerId: 'cust-2', customerName: 'Layla', customerAvatar: getImage('avatar-customer-2').imageUrl, rating: 5, comment: 'The best bread I have ever had! So fresh and delicious.', createdAt: new Date('2023-04-10') },
];

export const mockProducts: Product[] = [
  { id: 'prod-1', name: 'Handcrafted Leather Handbag', description: 'A beautifully handcrafted leather handbag, perfect for everyday use. Made with genuine leather and features a spacious interior.', price: 150, images: [getImage('product-1')], category: 'Fashion', sellerId: 'seller-1', sellerName: 'Fatima\'s Boutique', status: 'active', createdAt: new Date('2023-03-01'), reviews: mockReviews.filter(r => r.productId === 'prod-1'), rating: 4.5 },
  { id: 'prod-2', name: 'Elegant Silver Necklace', description: 'A stunning silver necklace with a unique pendant design. Perfect for special occasions.', price: 75, images: [getImage('product-2')], category: 'Jewelry', sellerId: 'seller-2', sellerName: 'Nora\'s Creations', status: 'active', createdAt: new Date('2023-03-05'), reviews: mockReviews.filter(r => r.productId === 'prod-2'), rating: 5 },
  { id: 'prod-3', name: 'Organic Face Cream', description: 'Nourish your skin with this all-natural, organic face cream. Made with shea butter and essential oils.', price: 40, images: [getImage('product-3')], category: 'Beauty', sellerId: 'seller-1', sellerName: 'Fatima\'s Boutique', status: 'active', createdAt: new Date('2023-03-10'), reviews: [], rating: 0 },
  { id: 'prod-4', name: 'Bohemian Style Dress', description: 'A light and airy bohemian dress, perfect for summer days. Features intricate embroidery.', price: 120, images: [getImage('product-4')], category: 'Fashion', sellerId: 'seller-1', sellerName: 'Fatima\'s Boutique', status: 'active', createdAt: new Date('2023-03-12'), reviews: [], rating: 0 },
  { id: 'prod-5', name: 'Scented Soy Candle', description: 'Relax and unwind with this lavender-scented soy candle. Hand-poured and long-lasting.', price: 25, images: [getImage('product-5')], category: 'Home Goods', sellerId: 'seller-2', sellerName: 'Nora\'s Creations', status: 'active', createdAt: new Date('2023-03-15'), reviews: [], rating: 0 },
  { id: 'prod-6', name: 'Artisanal Bread Loaf', description: 'Freshly baked artisanal sourdough bread. Made with organic flour and a traditional starter.', price: 8, images: [getImage('product-6')], category: 'Mخبوزات', sellerId: 'seller-3', sellerName: 'Aisha\'s Kitchen', status: 'inactive', createdAt: new Date('2023-03-20'), reviews: mockReviews.filter(r => r.productId === 'prod-6'), rating: 5 },
  { id: 'prod-7', name: 'Hand-painted Ceramic Mug', description: 'A unique, one-of-a-kind ceramic mug, hand-painted with beautiful floral designs.', price: 30, images: [getImage('product-7')], category: 'Home Goods', sellerId: 'seller-2', sellerName: 'Nora\'s Creations', status: 'active', createdAt: new Date('2023-03-22'), reviews: [], rating: 0 },
  { id: 'prod-8', name: 'Stylish Sunglasses', description: 'Protect your eyes in style with these modern, UV-blocking sunglasses.', price: 90, images: [getImage('product-8')], category: 'Fashion', sellerId: 'seller-1', sellerName: 'Fatima\'s Boutique', status: 'active', createdAt: new Date('2023-03-25'), reviews: [], rating: 0 },
];

export const mockOrders: Order[] = [
  { id: 'order-1', product: mockProducts[0], sellerId: 'seller-1', customerId: 'cust-1', quantity: 1, totalPrice: 150, status: 'delivered', createdAt: new Date('2023-03-28') },
  { id: 'order-2', product: mockProducts[2], sellerId: 'seller-1', customerId: 'cust-2', quantity: 2, totalPrice: 80, status: 'shipped', createdAt: new Date('2023-03-29') },
  { id: 'order-3', product: mockProducts[4], sellerId: 'seller-2', customerId: 'cust-1', quantity: 1, totalPrice: 25, status: 'pending', createdAt: new Date('2023-03-30') },
  { id: 'order-4', product: mockProducts[1], sellerId: 'seller-2', customerId: 'cust-2', quantity: 1, totalPrice: 75, status: 'delivered', createdAt: new Date('2023-03-20') },
];

export const mockCustomers: Customer[] = [
    { id: 'cust-1', name: 'Sara', email: 'sara@email.com', phone: '555-111-2222', createdAt: new Date('2023-01-10') },
    { id: 'cust-2', name: 'Layla', email: 'layla@email.com', phone: '555-333-4444', createdAt: new Date('2023-02-05') },
];

// Mock function to get a user by role, useful for simulating logins
export const getMockUser = (role: 'admin' | 'seller' | 'customer') => {
    switch (role) {
        case 'admin': return mockUsers.find(u => u.role === 'admin');
        case 'seller': return mockUsers.find(u => u.role === 'seller');
        case 'customer': return mockUsers.find(u => u.role === 'customer');
        default: return undefined;
    }
}
