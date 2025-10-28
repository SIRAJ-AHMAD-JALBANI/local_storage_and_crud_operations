function getBookmarks() {
  try {
    const raw = localStorage.getItem("bookmarks");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = parsed.every(item =>
      item &&
      typeof item === "object" &&
      typeof item.name === "string" &&
      typeof item.category === "string" &&
      typeof item.url === "string"
    );
    return valid ? parsed : [];
  } catch {
    return [];
  }
}

function displayOrCloseForm() {
  document.getElementById("main-section").classList.toggle("hidden");
  document.getElementById("form-section").classList.toggle("hidden");
}

function displayOrHideCategory() {
  document.getElementById("main-section").classList.toggle("hidden");
  document.getElementById("bookmark-list-section").classList.toggle("hidden");
}

const addBookmarkButton = document.getElementById("add-bookmark-button");
const closeFormButton = document.getElementById("close-form-button");
const addBookmarkButtonForm = document.getElementById("add-bookmark-button-form");
const viewCategoryButton = document.getElementById("view-category-button");
const closeListButton = document.getElementById("close-list-button");
const deleteBookmarkButton = document.getElementById("delete-bookmark-button");
const categoryDropdown = document.getElementById("category-dropdown");
const categoryNameElements = document.querySelectorAll(".category-name");
const categoryList = document.getElementById("category-list");

addBookmarkButton.addEventListener("click", () => {
  const category = categoryDropdown.value;
  categoryNameElements.forEach(el => (el.innerText = category));
  displayOrCloseForm();
});

closeFormButton.addEventListener("click", displayOrCloseForm);

addBookmarkButtonForm.addEventListener("click", () => {
  const nameInput = document.getElementById("name");
  const urlInput = document.getElementById("url");
  const name = nameInput.value.trim();
  const url = urlInput.value.trim();
  const category = categoryDropdown.value;
  if (!name || !url) {
    alert("Please enter both name and URL.");
    return;
  }
  const newBookmark = { name, category, url };
  const bookmarks = getBookmarks();
  bookmarks.push(newBookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  nameInput.value = "";
  urlInput.value = "";
  displayOrCloseForm();
});

function renderCategoryList(bookmarks) {
  if (!bookmarks || bookmarks.length === 0) {
    categoryList.innerHTML = "<p>No Bookmarks Found</p>";
    return;
  }
  categoryList.innerHTML = "";
  bookmarks.forEach(b => {
    const id = b.name.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-_]/g, "");
    const wrapper = document.createElement("div");
    const input = document.createElement("input");
    input.type = "radio";
    input.id = id;
    input.name = "bookmark";
    input.value = b.name;
    const label = document.createElement("label");
    label.htmlFor = id;
    const anchor = document.createElement("a");
    anchor.href = b.url;
    anchor.target = "_blank";
    anchor.textContent = b.name;
    label.appendChild(anchor);
    wrapper.appendChild(input);
    wrapper.appendChild(label);
    categoryList.appendChild(wrapper);
  });
}

viewCategoryButton.addEventListener("click", () => {
  const category = categoryDropdown.value;
  categoryNameElements.forEach(el => (el.innerText = category));
  const bookmarks = getBookmarks();
  const filtered = bookmarks.filter(b => b.category === category);
  renderCategoryList(filtered);
  displayOrHideCategory();
});

closeListButton.addEventListener("click", displayOrHideCategory);

deleteBookmarkButton.addEventListener("click", () => {
  const selectedRadio = document.querySelector('input[name="bookmark"]:checked');
  const category = categoryDropdown.value;
  if (!selectedRadio) {
    alert("Please select a bookmark to delete.");
    return;
  }
  const nameToDelete = selectedRadio.value;
  let bookmarks = getBookmarks();
  bookmarks = bookmarks.filter(
    b => !(b.name === nameToDelete && b.category === category)
  );
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  const filtered = bookmarks.filter(b => b.category === category);
  renderCategoryList(filtered);
});
