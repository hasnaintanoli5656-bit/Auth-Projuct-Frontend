import { useState } from "react";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";
import { aiApi } from "../../api/services";
import { useToast } from "../../context/ToastContext";

const empty = { name: "", description: "", price: "", category: "", stock: "", image: "" };

export default function ProductForm({ initial, categories = [], submitting, onSubmit, onCancel }) {
  const toast = useToast();
  const [form, setForm] = useState(initial ? { ...empty, ...initial } : empty);
  const [errors, setErrors] = useState({});
  const [facts, setFacts] = useState("");
  const [lang, setLang] = useState("English");
  const [generating, setGenerating] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const generate = async () => {
    const list = facts.split("\n").map((s) => s.trim()).filter(Boolean);
    if (!form.name.trim()) return toast.error("Pehle product ka naam likhein.");
    if (list.length === 0) return toast.error("Kam az kam ek feature likhein.");
    setGenerating(true);
    try {
      const res = await aiApi.generateText({ name: form.name.trim(), facts: list, language: lang });
      setForm((f) => ({
        ...f,
        description: res.data.description,
        category: f.category || res.data.category,
      }));
      toast.success("Description ban gayi. Check karke save karein.");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setGenerating(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Enter a product name.";
    if (!form.description.trim()) errs.description = "Add a short description.";
    if (form.price === "" || Number(form.price) < 0) errs.price = "Enter a valid price.";
    if (!form.category.trim()) errs.category = "Enter a category.";
    if (form.stock === "" || Number(form.stock) < 0) errs.stock = "Enter the stock quantity.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      stock: Number(form.stock),
      image: form.image.trim(),
    });
  };

  return (
    <form onSubmit={submit} noValidate className="form-grid">
      <Input label="Name" value={form.name} onChange={set("name")} error={errors.name} className="span-2" />

      <div className="ai-box span-2">
        <strong>Write with AI</strong>
        <div className="field">
          <label htmlFor="f-facts">Key features (ek line mein ek)</label>
          <textarea id="f-facts" rows={3} value={facts} onChange={(e) => setFacts(e.target.value)} placeholder={"wireless\nbattery se chalta hai"} />
        </div>
        <div className="ai-row">
          <Select id="f-lang" value={lang} onChange={(e) => setLang(e.target.value)} options={[{ value: "English", label: "English" }, { value: "Roman Urdu", label: "Roman Urdu" }]} />
          <Button type="button" variant="ghost" loading={generating} onClick={generate}>Generate with AI</Button>
        </div>
      </div>

      <div className="field span-2">
        <label htmlFor="f-description">Description</label>
        <textarea id="f-description" rows={4} value={form.description} onChange={set("description")} className={errors.description ? "has-error" : ""} />
        {errors.description && <p className="field-error">{errors.description}</p>}
      </div>
      <Input label="Price" type="number" min="0" value={form.price} onChange={set("price")} error={errors.price} />
      <Input label="Stock" type="number" min="0" value={form.stock} onChange={set("stock")} error={errors.stock} />
      <div className="field span-2">
        <label htmlFor="f-category">Category</label>
        <input id="f-category" list="category-list" value={form.category} onChange={set("category")} className={errors.category ? "has-error" : ""} />
        <datalist id="category-list">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        {errors.category && <p className="field-error">{errors.category}</p>}
      </div>
      <Input label="Image URL (optional)" value={form.image} onChange={set("image")} className="span-2" placeholder="https://…" />
      <div className="form-actions span-2">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={submitting}>{initial ? "Save changes" : "Add product"}</Button>
      </div>
    </form>
  );
}