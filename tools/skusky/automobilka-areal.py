"""Automobilka pri Trnave z ľubovoľného miesta: python3 tools/skusky/automobilka-areal.py meno=x,y,výška,cieľ_x,cieľ_y,cieľ_výška,uhol[@hodina] …
x, y sú metre na východ a na juh od 48.3620, 17.6300, výšky n. m. (zem je v 149 m). Obrázky meno.jpg sú v priečinku VYSTUP. Ostatné ako v rampova-areal.py.
Príklad: python3 tools/skusky/automobilka-areal.py rampy=330,760,190,270,500,152,55 celok=-300,1100,520,0,200,150,60"""
import os
T = os.path.dirname(os.path.abspath(__file__)); s = open(T + '/rampova-areal.py').read().replace('21.2640 + x / 73410, 48.7366', '17.6300 + x / 73970, 48.3620').replace('48.7375,21.2638', '48.3620,17.6300').replace("'8142'", "'8151'")
exec(compile(s, T + '/rampova-areal.py', 'exec'))
