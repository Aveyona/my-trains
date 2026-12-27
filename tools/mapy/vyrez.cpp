// Výrez z OSM, ktorý vystačí s malou pamäťou: pamätá si len čísla prvkov, ktoré do výrezu patria (osmium extract drží bitovú mapu všetkých čísel sveta).
// Použitie: vyrez <vstup.pbf> <výstup.pbf> <blízke.poly> [široké.poly]
// V blízkom území ostáva všetko, v širokom len lesy, vody a plochy. Cesty a plochy na okraji ostávajú celé.
#include <osmium/io/pbf_input.hpp>
#include <osmium/io/pbf_output.hpp>
#include <osmium/osm.hpp>
#include <algorithm>
#include <cmath>
#include <cstring>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>
using V = std::vector<int64_t>;
struct Uzemie {
  struct U { double x0, y0, x1, y1; }; std::vector<U> S; double x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; static constexpr int N = 4096; std::vector<std::vector<int>> pas;
  bool ma = false;
  void nacitaj(const char* f) {
    std::ifstream i(f); std::string l; std::getline(i, l); std::vector<std::pair<double, double>> P; bool v = false;
    while (std::getline(i, l)) { if (l.rfind("END", 0) == 0) { if (v) { for (size_t k = 0; k < P.size(); k++) { auto &a = P[k], &b = P[(k + 1) % P.size()]; S.push_back({a.first, a.second, b.first, b.second}); } P.clear(); v = false; } continue; }
      double x, y; if (v && std::sscanf(l.c_str(), "%lf %lf", &x, &y) == 2) { P.push_back({x, y}); x0 = std::min(x0, x); x1 = std::max(x1, x); y0 = std::min(y0, y); y1 = std::max(y1, y); } else if (!v) v = true; }
    pas.resize(N); for (int k = 0; k < (int)S.size(); k++) { int a = riadok(std::min(S[k].y0, S[k].y1)), b = riadok(std::max(S[k].y0, S[k].y1)); for (int r = a; r <= b; r++) pas[r].push_back(k); } ma = true;
  }
  int riadok(double y) const { return std::max(0, std::min(N - 1, (int)((y - y0) / (y1 - y0) * N))); }
  bool vnutri(double x, double y) const { if (!ma || x < x0 || x > x1 || y < y0 || y > y1) return false; bool v = false; for (int k : pas[riadok(y)]) { const U& s = S[k]; if ((s.y0 > y) != (s.y1 > y) && x < (s.x1 - s.x0) * (y - s.y0) / (s.y1 - s.y0) + s.x0) v = !v; } return v; }
};
static bool je(const V& a, int64_t i) { return std::binary_search(a.begin(), a.end(), i); }
static void urovnaj(V& a) { std::sort(a.begin(), a.end()); a.erase(std::unique(a.begin(), a.end()), a.end()); a.shrink_to_fit(); }
static bool plocha(const osmium::TagList& t) { const char* w = t["waterway"]; return t.has_key("natural") || t.has_key("landuse") || t.has_key("water") || (w && (!std::strcmp(w, "river") || !std::strcmp(w, "riverbank"))); }
template <class F> void cez(const char* f, osmium::osm_entity_bits::type co, F fn) { osmium::io::Reader r{f, co}; while (osmium::memory::Buffer b = r.read()) for (auto& o : b.select<osmium::OSMObject>()) fn(o); r.close(); }

int main(int n, char** a) {
  if (n < 4) return 1; Uzemie B, S; B.nacitaj(a[3]); if (n > 4) S.nacitaj(a[4]); V nb, ns, w, wd, r, nv;
  cez(a[1], osmium::osm_entity_bits::node, [&](osmium::OSMObject& o) { auto& q = static_cast<osmium::Node&>(o); if (!q.location().valid()) return; double x = q.location().lon(), y = q.location().lat(); if (B.vnutri(x, y)) nb.push_back(q.id()); else if (S.vnutri(x, y)) ns.push_back(q.id()); });
  std::sort(nb.begin(), nb.end()); std::sort(ns.begin(), ns.end()); std::cerr << "uzly " << nb.size() << " + " << ns.size() << "\n";
  auto uzly = [&](const osmium::Way& q) { for (const auto& z : q.nodes()) nv.push_back(z.ref()); };
  cez(a[1], osmium::osm_entity_bits::way, [&](osmium::OSMObject& o) { auto& q = static_cast<osmium::Way&>(o); bool pl = !ns.empty(), h = false; for (const auto& z : q.nodes()) if (je(nb, z.ref()) || (pl && je(ns, z.ref()))) { h = true; if (je(nb, z.ref())) { w.push_back(q.id()); uzly(q); return; } } if (h) { if (plocha(q.tags())) { w.push_back(q.id()); uzly(q); } else if (q.tags().empty()) wd.push_back(q.id()); } });
  std::sort(w.begin(), w.end()); std::sort(wd.begin(), wd.end()); V ch;
  cez(a[1], osmium::osm_entity_bits::relation, [&](osmium::OSMObject& o) { auto& q = static_cast<osmium::Relation&>(o); const char* t = q.tags()["type"]; bool mp = t && !std::strcmp(t, "multipolygon"), pl = plocha(q.tags()), h = false; for (const auto& m : q.members()) { if (m.type() == osmium::item_type::way && (je(w, m.ref()) || (mp && pl && je(wd, m.ref())))) { h = true; break; } if (m.type() == osmium::item_type::node && je(nb, m.ref())) { h = true; break; } }
    if (!h) return; r.push_back(q.id()); if (mp && q.members().size() < 3000) for (const auto& m : q.members()) if (m.type() == osmium::item_type::way && !je(w, m.ref())) ch.push_back(m.ref()); });
  V().swap(wd); V().swap(ns); urovnaj(ch); urovnaj(r); cez(a[1], osmium::osm_entity_bits::way, [&](osmium::OSMObject& o) { auto& q = static_cast<osmium::Way&>(o); if (je(ch, q.id())) uzly(q); });
  w.insert(w.end(), ch.begin(), ch.end()); urovnaj(w); urovnaj(nv); std::cerr << "cesty " << w.size() << ", relácie " << r.size() << "\n";
  osmium::io::File f{a[1]}; osmium::io::Reader in{f}; osmium::io::Header h = in.header(); osmium::io::Writer out{a[2], h, osmium::io::overwrite::allow};
  while (osmium::memory::Buffer b = in.read()) for (auto& o : b.select<osmium::OSMObject>()) { bool ano = o.type() == osmium::item_type::node ? (je(nb, o.id()) || je(nv, o.id())) : o.type() == osmium::item_type::way ? je(w, o.id()) : je(r, o.id()); if (ano) out(o); }
  out.close(); in.close();
}
