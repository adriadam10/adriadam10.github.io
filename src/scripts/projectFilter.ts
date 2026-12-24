// Filters the page of all projects by tag and splits it in as many pages as the
// window needs to show it without scrolling. Tags of one kind add up (Rust or
// Go); different kinds narrow down (Rust and Wii). The filter lives in the
// address, `?tag=Rust&tag=Wii`, so it can be shared.
const DESKTOP = "(min-width: 64rem)";

let cleanUp: AbortController | undefined;

export function setUpProjectFilter() {
  cleanUp?.abort();
  const list = document.querySelector<HTMLElement>("#projects");
  const filters = document.querySelector<HTMLElement>("#filters");
  if (!list || !filters) return;

  cleanUp = new AbortController();
  const { signal } = cleanUp;
  const get = <T extends HTMLElement>(id: string) =>
    document.getElementById(id) as T;
  const previous = get<HTMLButtonElement>("previous");
  const next = get<HTMLButtonElement>("next");
  const clear = get<HTMLButtonElement>("clear");

  const cards = [...list.children].map(element => ({
    element: element as HTMLElement,
    tags: new Set<string>(
      JSON.parse((element as HTMLElement).dataset.tags ?? "[]")
    ),
  }));
  const buttons = [...filters.querySelectorAll<HTMLButtonElement>(".tag")].map(
    element => ({
      element,
      tag: element.dataset.tag ?? "",
      facet: element.closest<HTMLElement>("[data-facet]")?.dataset.facet ?? "",
    })
  );
  const facets = [...new Set(buttons.map(({ facet }) => facet))];

  const known = new Set(buttons.map(({ tag }) => tag));
  const selected = new Set(
    new URLSearchParams(location.search).getAll("tag").filter(t => known.has(t))
  );
  let first = 0;

  const matches = (tags: Set<string>, except?: string) =>
    facets.every(facet => {
      if (facet === except) return true;
      const wanted = buttons.filter(
        b => b.facet === facet && selected.has(b.tag)
      );
      return wanted.length === 0 || wanted.some(b => tags.has(b.tag));
    });

  /** Whole rows of cards, in as many pages as the free height asks for. */
  function paginate(visible: HTMLElement[]): HTMLElement[][] {
    if (!matchMedia(DESKTOP).matches || visible.length === 0) return [visible];
    const pager = previous.closest<HTMLElement>("div.mt-auto")!;
    const footer = document.querySelector("footer")!;
    const main = getComputedStyle(document.querySelector("main")!);
    const space =
      innerHeight -
      (list!.getBoundingClientRect().top + scrollY) -
      pager.offsetHeight -
      footer.offsetHeight -
      parseFloat(main.paddingBottom);
    const columns = getComputedStyle(list!).gridTemplateColumns.split(
      " "
    ).length;

    const pages: HTMLElement[][] = [[]];
    let used = 0;
    for (let i = 0; i < visible.length; i += columns) {
      const row = visible.slice(i, i + columns);
      const height = Math.max(...row.map(card => card.offsetHeight));
      if (used > 0 && used + height > space) {
        pages.push([]);
        used = 0;
      }
      pages[pages.length - 1].push(...row);
      used += height;
    }
    return pages;
  }

  function render() {
    const found = cards
      .filter(({ tags }) => matches(tags))
      .map(({ element }) => element);
    for (const { element } of cards) element.hidden = !found.includes(element);

    const pages = paginate(found);
    // The first project on screen stays on screen when the window changes.
    const page = Math.max(
      0,
      pages.findIndex(cards => cards.includes(found[first]))
    );
    for (const element of found)
      element.hidden = !pages[page].includes(element);

    for (const { element, tag, facet } of buttons) {
      const on = selected.has(tag);
      element.setAttribute("aria-pressed", String(on));
      // A tag that would leave the list empty cannot be chosen.
      element.disabled =
        !on && !cards.some(({ tags }) => tags.has(tag) && matches(tags, facet));
    }
    get("count").textContent =
      `${found.length} ${found.length === 1 ? "project" : "projects"}`;
    get("page").textContent =
      pages.length > 1 ? `${page + 1} / ${pages.length}` : "";
    previous.disabled = page === 0;
    next.disabled = page === pages.length - 1;
    clear.disabled = selected.size === 0;
    markTab();
    const goTo = (target: number) => () => {
      first = found.indexOf(pages[target][0]);
      render();
    };
    previous.onclick = goTo(page - 1);
    next.onclick = goTo(page + 1);
  }

  /** Contributions is this same page, filtered by its role. */
  function markTab() {
    const contributions = selected.size === 1 && selected.has("Contributor");
    document
      .querySelectorAll<HTMLAnchorElement>('nav a[href^="/projects/all/"]')
      .forEach(tab => {
        const current = Boolean(tab.search) === contributions;
        if (current) tab.setAttribute("aria-current", "page");
        else tab.removeAttribute("aria-current");
      });
  }

  function change() {
    first = 0;
    const query = new URLSearchParams([...selected].map(t => ["tag", t]));
    history.replaceState(
      history.state,
      "",
      query.size > 0 ? `?${query}` : location.pathname
    );
    render();
  }

  function toggle(tag: string) {
    if (!selected.delete(tag)) selected.add(tag);
    change();
  }

  for (const { element, tag } of buttons)
    element.addEventListener("click", () => toggle(tag), { signal });
  clear.addEventListener("click", () => (selected.clear(), change()), {
    signal,
  });
  // The tags of a card are links to this page; here they filter in place.
  list.addEventListener(
    "click",
    event => {
      const link = (event.target as HTMLElement).closest<HTMLElement>("a.tag");
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      event.stopPropagation();
      if (!selected.has(link.dataset.tag ?? "")) toggle(link.dataset.tag ?? "");
    },
    { signal, capture: true }
  );
  window.addEventListener("resize", render, { signal });
  document.fonts.ready.then(() => !signal.aborted && render());
  render();
}
