import { useEffect, useState } from 'react';
import { ImagePlus, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { countWords } from '../utils/wordCounter';
import { createBlog, updateBlog } from '../services/blogService';

const categories = ['Technology','Programming','Business','Lifestyle','Education','Design','Artificial Intelligence','Personal Development','Other'];
const blank = { title:'', author:'', category:'Technology', excerpt:'', content:'', coverImage:'', imagesText:'', videoUrl:'', status:'published' };

export default function BlogForm({ initial, onSaved }) {
  const [form, setForm] = useState(blank);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  useEffect(() => {
    if (initial) setForm({ ...blank, ...initial, imagesText: (initial.images || []).join('\n') });
  }, [initial]);
  const words = countWords(form.content);
  const remaining = 1000 - words;
  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((old) => ({ ...old, [name]: '' }));
  };
  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Please add a title.';
    if (!form.author.trim()) next.author = 'Please add your name.';
    if (!form.excerpt.trim()) next.excerpt = 'Please add a short description.';
    if (!form.content.trim()) next.content = 'Your story cannot be empty.';
    if (words > 1000) next.content = 'Your story must be 1000 words or fewer.';
    if (form.coverImage.trim() && !/^https?:\/\//i.test(form.coverImage.trim())) next.coverImage = 'Enter a valid http or https image URL.';
    if (form.videoUrl.trim() && !/^https?:\/\//i.test(form.videoUrl.trim())) next.videoUrl = 'Enter a valid video URL.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const now = new Date().toISOString();
    const payload = {
      title: form.title.trim(), author: form.author.trim(), category: form.category,
      excerpt: form.excerpt.trim(), content: form.content.trim(), coverImage: form.coverImage.trim(),
      images: form.imagesText.split('\n').map((x) => x.trim()).filter(Boolean),
      videoUrl: form.videoUrl.trim(), status: form.status,
      createdAt: initial?.createdAt || now, updatedAt: now, ...(initial?.featured ? { featured: true } : {})
    };
    try {
      const saved = initial ? await updateBlog(initial.id, payload) : await createBlog(payload);
      toast.success(initial ? 'Story updated successfully' : 'Your story has been published');
      onSaved(saved);
    } catch (err) {
      console.error('Save blog failed:', err);
      toast.error('Could not save your story. Check that the API server is running.');
    } finally { setSaving(false); }
  };
  return <form className="editor-form" onSubmit={submit} noValidate>
    <div className="form-main">
      <label>Story title<input name="title" value={form.title} onChange={change} placeholder="Give your story a compelling title" maxLength={120}/>{errors.title && <small className="field-error">{errors.title}</small>}</label>
      <div className="form-two">
        <label>Author name<input name="author" value={form.author} onChange={change} placeholder="Your name"/>{errors.author && <small className="field-error">{errors.author}</small>}</label>
        <label>Category<select name="category" value={form.category} onChange={change}>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
      </div>
      <label>Short description<textarea name="excerpt" rows="2" value={form.excerpt} onChange={change} placeholder="A concise introduction to your story..." maxLength={220}/>{errors.excerpt && <small className="field-error">{errors.excerpt}</small>}</label>
      <label className="content-label">Your story<textarea name="content" rows="14" value={form.content} onChange={change} placeholder="Start writing your story here..."/>{errors.content && <small className="field-error">{errors.content}</small>}<div className={`word-meter ${words > 1000 ? 'over' : ''}`}><span>{words} / 1000 words</span><span>{remaining >= 0 ? `${remaining} words remaining` : `${Math.abs(remaining)} words over limit`}</span></div></label>
      <div className="form-two">
        <label>Cover image URL<input name="coverImage" value={form.coverImage} onChange={change} placeholder="https://..."/>{errors.coverImage && <small className="field-error">{errors.coverImage}</small>}</label>
        <label>YouTube video URL <em>(optional)</em><input name="videoUrl" value={form.videoUrl} onChange={change} placeholder="https://youtube.com/watch?v=..."/>{errors.videoUrl && <small className="field-error">{errors.videoUrl}</small>}</label>
      </div>
      <label>Additional image URLs <em>(one per line)</em><textarea name="imagesText" rows="3" value={form.imagesText} onChange={change} placeholder={'https://image-one.jpg\nhttps://image-two.jpg'}/></label>
      {form.coverImage.trim() && <div className="preview-image"><span><ImagePlus size={15}/> Cover preview</span><img src={form.coverImage} alt="Cover preview" onError={(e) => { e.currentTarget.style.display = 'none'; }}/></div>}
    </div>
    <aside className="form-sidebar"><div className="publish-box"><span className="eyebrow">PUBLICATION</span><label>Status<select name="status" value={form.status} onChange={change}><option value="published">Published</option><option value="draft">Draft</option></select></label><p>Your story will be {form.status === 'published' ? 'visible to everyone' : 'saved as a draft'}.</p><button className="button button-accent full" disabled={saving || words > 1000}>{saving ? 'Saving...' : <><Save size={16}/>{initial ? 'Save changes' : 'Publish story'}</>}</button><small className="muted">Maximum 1,000 words. Required fields must be completed.</small></div></aside>
  </form>;
}
