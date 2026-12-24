/**
 * PaymentReturnPage.jsx  (Fawry)
 * Route: /payment-return   <- هذا هو الـ ReturnUrl المسجل في Fawry:ReturnUrl
 *
 * Fawry يرجّع العميل هنا بعد الدفع ومعاه ?merchantRefNumber=...&statusCode=... إلخ.
 * لا نثق في أي بيانات في الرابط: نسأل الباك إند (اللي بيعتمد على الـ webhook / Fawry status API)
 * ونكرر السؤال كل 4 ثواني لحد دقيقة.
 */
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';

const API_BASE = '/api';
const POLL_MS = 4000;
const MAX_ATTEMPTS = 15;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const persistPurchasedCourses = (cartItems) => {
    try {
        const existing = JSON.parse(localStorage.getItem('purchasedCourses') || '[]');
        const ids = new Set(existing.map((c) => String(c.id)));
        const newItems = cartItems
            .filter((i) => !ids.has(String(i.id)))
            .map((i) => ({
                id: i.id, slug: i.slug || '', title: i.title,
                place: i.place || i.instructor || '',
                instructor: i.instructor || i.place || 'غير محدد',
                date: i.date || '', image: i.image || 'book',
                currentPrice: i.currentPrice || 0, originalPrice: i.originalPrice || 0,
                isPurchased: true, progress: 0, purchasedAt: new Date().toISOString(),
            }));
        const merged = [...existing, ...newItems];
        localStorage.setItem('purchasedCourses', JSON.stringify(merged));
        const enrolled = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');
        const purchased = new Set(merged.map((c) => String(c.id)));
        localStorage.setItem('enrolledCourses', JSON.stringify(enrolled.filter((c) => !purchased.has(String(c.id)))));
    } catch (e) { console.error('Error persisting purchased courses:', e); }
};

const clearCart = () => {
    ['cartItems', 'pendingOrderId', 'pendingOrderNumber', 'pendingSuccessIndicator', 'pendingCartItems']
        .forEach((k) => localStorage.removeItem(k));
    window.dispatchEvent(new Event('cartUpdated'));
    window.dispatchEvent(new Event('purchaseCompleted'));
    window.dispatchEvent(new Event('enrollUpdated'));
};

export default function PaymentReturnPage() {
    const navigate = useNavigate();
    const { getToken } = useAuth();
    const [status, setStatus] = useState('verifying'); // verifying | success | pending | failed
    const [purchasedItems, setPurchasedItems] = useState([]);
    const [errorMsg, setErrorMsg] = useState('');
    const [countdown, setCountdown] = useState(5);
    const mounted = useRef(true);
    const started = useRef(false);

    const verify = async () => {
        setStatus('verifying');
        const params = new URLSearchParams(window.location.search);
        const orderNumber =
            params.get('merchantRefNumber') || params.get('orderNumber') || localStorage.getItem('pendingOrderNumber');

        if (!orderNumber) {
            setErrorMsg('بيانات الطلب مفقودة.');
            setStatus('failed');
            return;
        }

        for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
            if (!mounted.current) return;
            try {
                let token = null;
                try { token = await getToken(); } catch (_) { }
                const headers = token ? { Authorization: `Bearer ${token}` } : {};
                const res = await fetch(`${API_BASE}/checkout/result?orderNumber=${encodeURIComponent(orderNumber)}`, { headers });
                const data = await res.json().catch(() => ({}));

                if (res.status === 404 || res.status === 400 || res.status === 403) {
                    setErrorMsg(data.message || 'تعذر العثور على الطلب.');
                    setStatus('failed');
                    return;
                }
                if (res.ok && data.status === 'paid') {
                    let items = [];
                    try { items = JSON.parse(localStorage.getItem('pendingCartItems') || localStorage.getItem('cartItems') || '[]'); } catch (_) { }
                    persistPurchasedCourses(items);
                    clearCart();
                    if (!mounted.current) return;
                    setPurchasedItems(items);
                    setStatus('success');
                    return;
                }
                if (res.ok && data.status === 'failed') {
                    setErrorMsg(data.message || 'لم يتم تأكيد الدفع.');
                    setStatus('failed');
                    return;
                }
            } catch (err) {
                console.error('Payment verification error:', err);
            }
            await sleep(POLL_MS);
        }
        if (mounted.current) setStatus('pending');
    };

    useEffect(() => {
        mounted.current = true;
        if (!started.current) { started.current = true; verify(); }
        return () => { mounted.current = false; };
    }, []);

    useEffect(() => {
        if (status !== 'success') return;
        const timer = setInterval(() => {
            setCountdown((c) => {
                if (c <= 1) { clearInterval(timer); navigate('/my-courses'); return 0; }
                return c - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [status, navigate]);

    return (
        <>
            <style>{`
                * { font-family: "Noto Kufi Arabic", serif !important; box-sizing: border-box; }
                @keyframes spin { to { transform: rotate(360deg); } }
                @keyframes fadeInUp { from { opacity:0; transform:translateY(32px);} to { opacity:1; transform:translateY(0);} }
                @keyframes popIn { 0%{transform:scale(.4);opacity:0} 70%{transform:scale(1.12)} 100%{transform:scale(1);opacity:1} }
                .pr-page { min-height:100vh; background:#f7f8fc; display:flex; align-items:center; justify-content:center; padding:24px; direction:rtl; }
                .pr-verifying { text-align:center; animation: fadeInUp .5s ease both; }
                .pr-verifying .spinner { width:72px; height:72px; border:6px solid #e0e7f0; border-top-color:#0865a8; border-radius:50%; margin:0 auto 28px; animation: spin .9s linear infinite; }
                .pr-verifying h2 { font-size:26px; font-weight:bold; color:#0865a8; margin:0 0 12px; }
                .pr-verifying p { font-size:16px; color:#666; margin:0; }
                .pr-card { background:#fff; border-radius:24px; padding:48px 40px; max-width:560px; width:100%; box-shadow:0 20px 60px rgba(0,0,0,.10); animation: fadeInUp .5s ease both; text-align:center; }
                .pr-icon { width:96px; height:96px; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 24px; animation: popIn .6s cubic-bezier(.34,1.56,.64,1) both; font-size:44px; color:#fff; }
                .pr-icon.ok { background:linear-gradient(135deg,#1a7a3c,#27ae60); box-shadow:0 8px 28px rgba(26,122,60,.35); }
                .pr-icon.warn { background:linear-gradient(135deg,#d97706,#f59e0b); box-shadow:0 8px 28px rgba(217,119,6,.35); }
                .pr-icon.bad { background:linear-gradient(135deg,#dc2626,#ef4444); box-shadow:0 8px 28px rgba(220,38,38,.35); }
                .pr-title { font-size:28px; font-weight:bold; margin:0 0 8px; }
                .pr-sub { font-size:16px; color:#555; margin:0 0 24px; line-height:1.7; }
                .pr-items { background:#f0fdf4; border:1.5px solid #bbf7d0; border-radius:14px; padding:16px 20px; margin-bottom:24px; text-align:right; }
                .pr-item { display:flex; gap:12px; padding:8px 0; border-bottom:1px solid #dcfce7; font-size:14px; }
                .pr-item:last-child { border-bottom:none; }
                .pr-item-title { flex:1; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
                .pr-item-price { font-weight:bold; color:#f57c00; }
                .pr-detail { background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:12px 16px; font-size:14px; color:#b91c1c; margin-bottom:24px; text-align:right; }
                .pr-note { background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:12px 16px; font-size:14px; color:#92400e; margin-bottom:24px; text-align:right; line-height:1.8; }
                .pr-btn-primary { width:100%; padding:14px; background:linear-gradient(135deg,#0865a8,#f57c00); color:#fff; border:none; border-radius:12px; font-size:16px; font-weight:bold; cursor:pointer; }
                .pr-btn-secondary { width:100%; padding:12px; background:#fff; color:#555; border:1.5px solid #ddd; border-radius:12px; font-size:15px; font-weight:600; cursor:pointer; margin-top:10px; }
                @media (max-width:540px){ .pr-card{padding:32px 20px;border-radius:16px;} .pr-title{font-size:24px;} }
            `}</style>

            <div className="pr-page">
                {status === 'verifying' && (
                    <div className="pr-verifying">
                        <div className="spinner" />
                        <h2>جاري التحقق من الدفع...</h2>
                        <p>قد يستغرق التأكيد بضع ثوانٍ، يرجى عدم إغلاق الصفحة</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="pr-card">
                        <div className="pr-icon ok">✓</div>
                        <h2 className="pr-title" style={{ color: '#1a7a3c' }}>تم الدفع بنجاح! 🎉</h2>
                        <p className="pr-sub">تمت عملية الدفع بنجاح وتمت إضافة الدورات إلى حسابك</p>
                        {purchasedItems.length > 0 && (
                            <div className="pr-items">
                                {purchasedItems.map((item) => (
                                    <div key={item.id} className="pr-item">
                                        <span className="pr-item-title">{item.title}</span>
                                        <span className="pr-item-price">{(item.currentPrice || 0).toFixed(2)} ج.م</span>
                                    </div>
                                ))}
                            </div>
                        )}
                        <p className="pr-sub">سيتم تحويلك إلى دوراتك خلال {countdown}</p>
                        <button className="pr-btn-primary" onClick={() => navigate('/my-courses')}>الانتقال إلى دوراتي الآن</button>
                        <button className="pr-btn-secondary" onClick={() => navigate('/')}>العودة إلى الصفحة الرئيسية</button>
                    </div>
                )}

                {status === 'pending' && (
                    <div className="pr-card">
                        <div className="pr-icon warn">⏳</div>
                        <h2 className="pr-title" style={{ color: '#b45309' }}>لم يصلنا تأكيد الدفع بعد</h2>
                        <p className="pr-sub">لو تم خصم المبلغ فلا تقلق، سيتم تفعيل دوراتك تلقائياً فور وصول التأكيد من فوري.</p>
                        <div className="pr-note">إذا اخترت الدفع النقدي من أحد منافذ فوري، سيتم التفعيل بعد إتمام الدفع هناك.</div>
                        <button className="pr-btn-primary" onClick={verify}>تحقق مرة أخرى</button>
                        <button className="pr-btn-secondary" onClick={() => navigate('/my-courses')}>الذهاب إلى دوراتي</button>
                    </div>
                )}

                {status === 'failed' && (
                    <div className="pr-card">
                        <div className="pr-icon bad">✕</div>
                        <h2 className="pr-title" style={{ color: '#dc2626' }}>لم تتم عملية الدفع</h2>
                        <p className="pr-sub">لم يتم تأكيد الدفع.</p>
                        {errorMsg && <div className="pr-detail">⚠️ {errorMsg}</div>}
                        <button className="pr-btn-primary" onClick={() => navigate('/cart')}>العودة إلى السلة والمحاولة مجدداً</button>
                        <button className="pr-btn-secondary" onClick={() => navigate('/')}>العودة إلى الصفحة الرئيسية</button>
                    </div>
                )}
            </div>
        </>
    );
}
