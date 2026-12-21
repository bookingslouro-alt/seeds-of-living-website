# Seeds of Living LLC

Site da agência, em HTML, CSS, JavaScript e PHP. Não precisa de build.

- `config.js`: telefone, WhatsApp e redes sociais exibidos no site. O que ficar vazio não aparece.
- `contact.php`: recebe os formulários.
- `contact-config.php`: e-mail de destino. Não vai para o repositório; crie na hospedagem a partir do `contact-config.example.php`. Sem ele, o formulário não envia.
- `assets/`: estilo, script, fontes e ícone.

Para publicar, envie os arquivos para a pasta `public_html` de uma hospedagem com PHP e envio de e-mail.
No GitHub Pages o `contact.php` não roda. Lá, o formulário usa o Web3Forms: preencha `formKey` no `config.js`.
