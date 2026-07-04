# IlmBox

Claude Code promptlari va yangi AI vositalari bo'yicha amaliy ma'lumotlarni yuritish uchun MVP.

## Ishga tushirish

```bash
npm run start
```

Keyin brauzerda oching:

```text
http://127.0.0.1:5173/
```

## MVP imkoniyatlari

- Prompt qo'shish, tahrirlash, o'chirish va copy qilish
- Prompt tavsifi va kategoriya bo'yicha yuritish
- Promptlarda qidiruv va kategoriya filteri
- AI vositalari haqida ma'lumot qo'shish, tahrirlash va o'chirish
- AI ma'lumotlarida qidiruv va status filteri
- Ma'lumotlarni brauzer `localStorage`ida saqlash

## MCP

Codex uchun `playwright` MCP global konfiguratsiyaga qo'shildi:

```text
playwright -> npx --cache /Users/odilbek/.npm-codex -y @playwright/mcp@latest
```
