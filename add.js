const form = document.getElementById('product-form');
const modal = document.getElementById('feedback-modal');
const message = document.getElementById('feedback-message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value.trim();
  const price = parseFloat(document.getElementById('price').value);
  const description = document.getElementById('description').value.trim();
  const category = document.getElementById('category').value;
  const image = document.getElementById('image').value.trim();

  if (!title || !description || !category || !image || isNaN(price) || price <= 0) {
    showModal(' يرجى ملء جميع الحقول بشكل صحيح.', 'red');
    return;
  }

  const productData = { title, price, description, category, image };

  try {
    const response = await fetch('https://fakestoreapi.com/products', {
      method: 'POST',
      body: JSON.stringify(productData),
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) throw new Error('فشل في الإرسال');

    const result = await response.json();
    showModal(` تمت إضافة المنتج بنجاح (ID: ${result.id})`, 'green');
    form.reset();

  } catch (error) {
    console.error('حدث خطأ:', error);
    showModal(' حدث خطأ أثناء الإرسال. حاول مجددًا.', 'red');
  }
});

function showModal(text, color) {
  message.textContent = text;
  message.style.color = color;
  modal.style.display = 'block';

  setTimeout(() => {
    modal.style.display = 'none';
  }, 3000);
}
