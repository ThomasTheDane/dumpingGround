# Ars Geometriae: The Complete Treatise on Gothic Geometry & Compass Construction

> *"Ars sine scientia nihil est"* — "Craft without geometric science is nothing."  
> — Jean Mignot, Master Mason at the Milan Cathedral Congress of 1392

---

## 1. The Medieval Tracing Floor & Non-Numerical Constructive Geometry

Between c. 1140 (Saint-Denis) and c. 1530 (Late Perpendicular & Flamboyant Gothic), cathedral master masons designed extraordinarily complex stone vaults, traceried windows, pinnacles, and rose windows **without algebraic coordinates, trigonometry tables, or standardized metric rulers**.

Instead, Gothic architecture is **pure constructive Euclidean geometry** executed at two scales:
1. **Parchment Design (*Parchemin*)**: Drawn with a small brass dividers-compass (*circinus*) and straightedge (*regula*).
2. **The Full-Scale Tracing Floor (*Trasura* / *Épure*)**: Incised directly into a smooth gypsum-plaster floor inside the cathedral's tracing house (surviving examples remain at **York Minster** and **Wells Cathedral**) using a great iron compass, taut chalk cords, and wooden straightedges. Once the skeleton of centerlines (*traits directeurs*) was struck on the floor, thin wooden or zinc templates (*molles*) were cut to guide stonecutters carving the limestone *voussoirs* and *mullions*.

### Why Zero Numbers Were Needed
Every Gothic composition begins from a **single given baseline span $AB$** (the clear opening between two window jambs, or the diameter of a rose oculus). Every subsequent dimension is derived solely by:
- **Circle–Circle Intersections**: Finding equidistant vertices, perpendicular bisectors, and equilateral triangles.
- **Line–Circle Intersections**: Stepping off radii, halving or doubling modules, and locating tangent points.
- **Line–Line Intersections**: Projecting **lines of centers** and radial mullions to locate inflection points and compound arch centers.

Because every step depends proportionally on $AB$, the same geometric recipe scales losslessly from a 12-inch choir stall panel (such as the Carlisle Cathedral oak panelling documented by R.W. Billings in 1842) to a 43-foot stone rose window at Chartres or Notre-Dame de Paris.

---

## 2. The Three Generative Proportional Engines

Medieval lodge handbooks — from **Villard de Honnecourt's** *Portfolio* (c. 1230) to **Mathes Roriczer's** *Büchlein von der Fialen Gerechtigkeit* (*Booklet on the Correctness of Pinnacles*, 1486) and *Geometria Deutsch* — codify three primary generative systems:

### 2.1 *Ad Triangulum* (The $\sqrt{3}$ Equilateral System)
Born directly from **Euclid's Proposition I.1** (the **Vesica Piscis**):
1. Given baseline $AB$ of length $S$, plant the compass at $A$ with radius $S$ and strike an arc; plant at $B$ with radius $S$ and strike a second arc intersecting the first at $V$ (above) and $V'$ (below).
2. Triangle $ABV$ is an exact equilateral triangle of altitude $h = \frac{\sqrt{3}}{2} S \approx 0.8660\,S$.
3. Line $VV'$ is the exact **perpendicular bisector** of $AB$, establishing the vertical axis of symmetry and midpoint $O$ without a square.
4. Planting a circle of radius $R$ and stepping the **unchanged compass radius $R$** around its circumference divides the circle into **6 exact $60^\circ$ arcs** (regular hexagon); connecting alternate vertices yields the equilateral triangle (**3-fold**), and bisecting the $60^\circ$ sectors yields **12-fold** rose windows ($30^\circ$) and **24-fold** outer arcades ($15^\circ$).

### 2.2 *Ad Quadratum* (The $\sqrt{2}$ Quadrature System)
Codified by Roriczer as *Quadratur* (rotating nested squares):
1. Start with a primary square $S_0$ of side $a_0$ inscribed in or circumscribing a circle.
2. Connect the **midpoints** of the four sides of $S_0$ to form a $45^\circ$-rotated inner square $S_1$ of side:
   $$a_1 = \frac{a_0}{\sqrt{2}} \approx 0.7071\,a_0$$
3. Connect the midpoints of $S_1$ (or intersect its inscribed circle with the diagonals of $S_0$) to form an upright inner square $S_2$ of side:
   $$a_2 = \frac{a_0}{2}$$
4. Iterating *quadratura* generates the sacred harmonic geometric series:
   $$1 \;:\; \frac{1}{\sqrt{2}} \;:\; \frac{1}{2} \;:\; \frac{1}{2\sqrt{2}} \;:\; \frac{1}{4} \;:\; \dots$$
   Masons used this exact $\sqrt{2}$ cascade to step down the concentric rings of **8-fold and 16-fold rose windows** (Laon, Lincoln North Rose, Notre-Dame West Rose) AND to proportion **mullion widths** (primary mullion : secondary sub-mullion : tertiary cusp bar $= 1 : \frac{1}{\sqrt{2}} : \frac{1}{2}$).

### 2.3 *Ad Pentagonum* & Radial Bisection
Used in five-lobed **cinquefoils** and 10-/20-part wheel windows (e.g., Saint-Denis, Amiens West Rose, Orvieto):
1. In circle $(O, R)$ with horizontal diameter $WE$ and top apex $N$:
2. Bisect radius $OE$ at $M = (\frac{1}{2}R, 0)$.
3. Plant compass at $M$, open to $N(0, R)$ (radius $\frac{\sqrt{5}}{2}R$), and swing down to diameter $WE$ at $P = (\frac{1-\sqrt{5}}{2}R, 0)$.
4. The chord distance $|NP| = R\sqrt{\frac{5-\sqrt{5}}{2}}$ is the **exact side length of the inscribed regular pentagon**, dividing the oculus into 5 equal $72^\circ$ lobes!

---

## 3. Complete Taxonomy & Compass Mechanics of Gothic Arches

Unlike the Romanesque semicircular arch — whose height is rigidly locked to half its span ($h = S/2$) — the **Gothic pointed arch** decouples height from span by splitting the single center into two (or four) compass centers. This allowed medieval vaults over rectangular bays of unequal side lengths to reach the exact same crown height while channeling outward lateral thrust more vertically into piers and flying buttresses.

Let springing points be $A = (-S/2, 0)$ and $B = (+S/2, 0)$, with span $S = |AB|$ and midpoint $O = (0, 0)$:

| Arch Type | Era & Examples | Compass Centers | Radius $R$ | Crown Height $h$ |
| :--- | :--- | :--- | :--- | :--- |
| **Semicircular** | Romanesque / Norman | Single center at $O(0,0)$ | $\frac{1}{2}S$ | $0.500\,S$ |
| **Equilateral** | High Gothic (Chartres, Reims, Amiens) | $C_L = B$, $C_R = A$ | $S$ | $\frac{\sqrt{3}}{2}S \approx 0.866\,S$ |
| **Lancet (Acute)** | Early English (Salisbury, Wells, Lincoln) | Outside span on extended springing line: $x = \pm(R - \frac{S}{2})$ | $> S$ (commonly $\frac{3}{2}S$ or $2S$) | $\sqrt{R^2 - \frac{R S}{1} \dots}$ (e.g., $1.323\,S$ at $R=\frac{3}{2}S$) |
| **Drop (*Tiers-Point*)** | French Bourges, English Decorated | Inside span on baseline (e.g. third-points $\pm \frac{S}{6}$ or quarter-points $\pm \frac{S}{4}$) | $\frac{2}{3}S$ or $\frac{3}{4}S$ | $0.745\,S$ ($R=\frac{3}{4}S$) or $0.661\,S$ ($R=\frac{2}{3}S$) |
| **Ogee (*Accolade*)** | Decorated & Flamboyant (Ely, Rouen, Venice) | 2 lower internal centers + 2 upper external centers above haunches | $\frac{1}{2}S$ (equilateral ogee) | $\frac{\sqrt{3}}{2}S \approx 0.866\,S$ |
| **Four-Centered Tudor** | English Perpendicular (King's College Chapel) | 2 haunch centers on baseline ($\pm \frac{S}{4}$) + 2 deep centers below baseline | $r_1 = \frac{1}{4}S$, $r_2 = (\frac{\sqrt{2}}{2}+\frac{1}{4})S$ | $\frac{\sqrt{2+\sqrt{2}}-1}{2}S \approx 0.424\,S$ |

> **Historical Note on *Arc en Tiers-Point***: In medieval French masonry, *tiers-point* originally meant dividing the span $AB$ into **three equal parts** and placing the two centers at the two inner division points ($R = \frac{2}{3}S$, a Drop Arch), whereas *quinte-point* placed centers at the fifth-points ($R = \frac{4}{5}S$). Later architectural writers generalized *tiers-point* to mean the third vertex of an equilateral arch.

---

## 4. The Tangent-Center Theorem: Secret Engine of All Compound & Flowing Tracery

Every flowing curve in Gothic architecture — whether a **Four-Centered Tudor Arch**, an **Ogee (*Accolade*) Arch**, a Flamboyant **Mouchette** (dagger/flame), a **Soufflet**, or R.W. Billings' swirling **Carlisle panels** — is composed purely of **circular arcs** that flow into one another with seamless **$G^1$ tangent continuity** (zero sharp corner at the joint).

How did medieval masons join two different circular arcs without calculus? Through a single unbreakable Euclidean law — **The Tangent-Center Theorem**:

> **Theorem (Collinearity of Centers and Point of Tangency)**  
> Two circular arcs $(C_1, r_1)$ and $(C_2, r_2)$ meet smoothly (sharing a common tangent line) at a transition point $T$ **if and only if** the three points $C_1$, $C_2$, and $T$ are **strictly collinear** (lie on a single straightedge line).

There are exactly two geometric cases, corresponding to the two visual vocabularies of late Gothic architecture:

### Case A: Internal Tangency — Same-Sense Compound Curves (Tudor & Basket-Handle Arches)
- **Geometry**: Both arcs curve toward the *same side* of their shared tangent. The smaller circle lies inside the larger circle ($r_2 > r_1$), and the smaller center $C_1$ lies **between** $C_2$ and the tangent joint $T$:
  $$|C_2 T| = |C_2 C_1| + |C_1 T| \quad \Longleftrightarrow \quad |C_1 C_2| = r_2 - r_1$$
- **Compass Recipe (Four-Centered Tudor Arch)**:
  1. Quadrisect baseline $AB$ ($A = (-1,0), B = (1,0)$) to place haunch centers $C_1(-0.5, 0)$ and $C_2(0.5, 0)$, and strike small haunch circles of radius $r_1 = 0.5$.
  2. Construct a $1 \times 1$ square downward beneath $C_1 C_2$ to establish deep centers $C_4(-0.5, -1)$ and $C_3(0.5, -1)$.
  3. Lay the **straightedge** from $C_3(0.5, -1)$ straight through $C_1(-0.5, 0)$ and extend it to intersect the left haunch circle at **$T_1$**!
  4. Because $C_3, C_1, T_1$ are collinear by construction, planting the compass at $C_3$ and opening to $T_1$ ($r_2 = \sqrt{2} + 0.5$) guarantees **exact $G^1$ tangency** where the tight lower haunch flows into the broad upper arch!

### Case B: External Tangency — Inflecting S-Curves (Ogee Arches, Mouchettes & Reticulated Nets)
- **Geometry**: The first arc curves *convexly* while the second curves *concavely* (an **inflection point** / *cyma reversa* S-curve). The two centers lie on **opposite sides** of the inflection point $T$:
  $$|C_1 C_2| = |C_1 T| + |T C_2| = r_1 + r_2$$
- **Compass Recipe (The Equilateral Ogee Arch)**:
  1. On baseline $AB$ from $(-1,0)$ to $(1,0)$ with midpoint $O(0,0)$, find the equilateral apex $V(0, \sqrt{3})$ and draw chords $AV$ and $BV$.
  2. Strike a semicircle centered at $O(0,0)$ of radius $r = |OA| = 1$. By symmetry of the $30^\circ\text{-}60^\circ\text{-}90^\circ$ triangle, this single semicircle **automatically bisects** $AV$ and $BV$ at $M_1(-0.5, \frac{\sqrt{3}}{2})$ and $M_2(0.5, \frac{\sqrt{3}}{2})$!
  3. Extend the line of centers $O \to M_1$ past $M_1$ (or intersect two arcs of radius $r = 1$ from $M_1$ and $V$) to locate upper center $O_3(-1, \sqrt{3})$ (and symmetrically $O_4(1, \sqrt{3})$).
  4. Check collinearity: $M_1 = \frac{1}{2}(O + O_3)$! Thus $O, M_1, O_3$ are strictly collinear with $|O M_1| = |M_1 O_3| = 1$.
  5. Lower haunches (centered at $O$, from $A \to M_1$ and $B \to M_2$) spring **vertically** from the jambs, inflect smoothly at $30^\circ$ across $M_1, M_2$, and sweep concavely around $O_3, O_4$ to kiss **vertically** in a sharp flame finial at $V$!

---

## 5. Foils, Cusps & Steiner Circle-Packing in Stone

A **foil** (*feuille*, leaf) is a scalloped multi-lobed figure formed inside an enclosing circle, arch, or spherical polygon: **trefoil** (3), **quatrefoil** (4), **cinquefoil** (5), **sexfoil** (6), **multifoil** ($8, 12$). Medieval masons used two distinct geometric families of foils:

### 5.1 Open Intersecting-Arc Foils (Cusped Oculus)
Centers are placed at the vertices of a regular $n$-gon (either on the enclosing circle of radius $R$ or at midpoint radius $R/2$), and equal circular arcs intersect one another at sharp inward-pointing stone teeth called **cusps** (*redents* or *nez*).
- **Example (Open Equilateral Trefoil)**: Step radius $R$ six times around oculus $(O, R)$. Select three alternate $120^\circ$ points $P_1, P_2, P_3$ (or their radial midpoints $M_1, M_2, M_3$ at distance $R/2$) and strike three equal arcs that meet at three dramatic inward cusps.

### 5.2 Mutually-Tangent Packed Circle Foils (Closed / Billings Foils)
Featured prominently in **Westminster Abbey**, **Reims**, **Sainte-Chapelle**, and **R.W. Billings' Plates**, $n$ equal circles of radius $r_n$ are packed inside an enclosing circle of radius $R$ so that **every lobe circle is tangent to both neighboring lobe circles AND internally tangent to the outer oculus**.

From the right triangle formed by main center $O$, lobe center $C_i$ (at distance $d_n = R - r_n$ from $O$), and the point of tangency between two adjacent lobes (subtending half-sector angle $\pi/n$):
$$\sin\!\left(\frac{\pi}{n}\right) = \frac{r_n}{R - r_n} \quad \Longrightarrow \quad r_n = \frac{R \sin(\pi/n)}{1 + \sin(\pi/n)}, \qquad d_n = \frac{R}{1 + \sin(\pi/n)}$$

| Foil Order $n$ | Sector Half-Angle $\pi/n$ | Exact Algebraic Foil Radius $r_n / R$ | Inner Eye Gap Radius $(R - 2r_n)/R$ | Pure Compass Construction |
| :---: | :---: | :--- | :--- | :--- |
| **$n = 3$ (Trefoil)** | $60^\circ$ | $(2\sqrt{3} - 3) \approx 0.4641$ | $7 - 4\sqrt{3} \approx 0.0718$ | Tangent at $N$ + $30^\circ$ angle bisector |
| **$n = 4$ (Quatrefoil)** | $45^\circ$ | $(\sqrt{2} - 1) \approx 0.4142$ | $3 - 2\sqrt{2} \approx 0.1716$ | *Ad quadratum* diagonal subtraction |
| **$n = 6$ (Sexfoil)** | $30^\circ$ | $\frac{1}{3} \approx 0.3333$ | **$\frac{1}{3}$ (Exact 7th equal circle!)** | Radial trisection ($1 : 1 : 1$) |
| **$n = 8$ (Octofoil)** | $22.5^\circ$ | $\frac{\sin 22.5^\circ}{1 + \sin 22.5^\circ} \approx 0.2768$ | $0.4465$ | $67.5^\circ$ tangent corner bisector |
| **$n = 12$ (Rose Ring)** | $15^\circ$ | $\frac{\sqrt{6}-\sqrt{2}}{4+\sqrt{6}-\sqrt{2}} \approx 0.2056$ | **$0.5888$ (Inner Rose Arcade Ring!)** | $75^\circ$ tangent corner bisector |

#### The Universal Master-Mason Compass Method for ANY $n$ (Zero Algebra!)
How did a 13th-century mason construct $r_3 = (2\sqrt{3}-3)R$ or $r_{12}$ without knowing $\sqrt{3}$ or $\sin 15^\circ$?
1. Divide oculus $(O, R)$ into $2n$ equal sectors of angle $\pi/n$. Let $ON$ be one lobe axis and $OQ$ be the adjacent sector boundary ray ($\angle NOQ = \pi/n$).
2. Erect the tangent line to the circle at $N$ ($\perp ON$) until it meets extended ray $OQ$ at corner **$K$**! *(Shortcut for $n=3$: since $\angle NOQ = 60^\circ$, a circle of radius $R$ centered at $Q$ automatically passes through $O$ and $N$ and hits extended ray $OQ$ at $K$ by Thales' Theorem!)*
3. **Bisect angle $\angle OKN$** with the compass to intersect $ON$ at **$C_1$**!
4. By Euclid's **Incenter Theorem** (Book IV, Prop. 4), $C_1$ lies on the angle bisectors of both $\angle QON'$ (by symmetry) and $\angle OKN$, so its perpendicular distance to boundary ray $OQ$ equals $|C_1 N|$! Hence circle $(C_1, |C_1 N|)$ is simultaneously tangent to both sector boundaries and to the outer circle at $N$!
5. Finally, cut away the inner touching portions of the circles (or cusp them inward) to turn packed circles into continuous flowing stone lobes.

---

## 6. Spherical Polygons & Bar Tracery Apollonian Tangency

### 6.1 The Spherical Triangle (Reuleaux Triangle)
Ubiquitous in High Gothic clerestories and triforia (**Notre-Dame de Paris**, **Westminster Abbey**, **Lichfield Cathedral**):
- Construct an equilateral triangle $ABC$ of side $s$.
- Strike three $60^\circ$ arcs: center $A$ from $B \to C$, center $B$ from $C \to A$, and center $C$ from $A \to B$.
- The resulting constant-width curved triangle encloses a centroid $G = \frac{1}{3}(A+B+C)$ (found where two perpendicular bisectors meet). Three foil circles packed inside its curved corners create the classic cusped spherical trefoil.

### 6.2 The Reims Cathedral Two-Light Window Theorem (c. 1211)
At **Reims Cathedral**, Jean d'Orbais invented **Bar Tracery** (*remplage*): two pointed lancet lights side-by-side surmounted by a circular **oculus** nestled beneath a single overarching equilateral arch.
Let the window jambs be $A(-1,0)$ and $B(1,0)$ with central mullion $O(0,0)$:
- The overarching equilateral arch uses centers $B(1,0)$ and $A(-1,0)$ with radius $R_{\text{out}} = 2$.
- The left equilateral lancet spans $A(-1,0)$ to $O(0,0)$ (radius $R_{\text{in}} = 1$); notice its right-hand arch is centered at **$A(-1,0)$**!
- Symmetrically, the right lancet's left-hand arch is centered at **$B(1,0)$** with radius $1$!
- **Miraculous Concentricity**: The outer right arch $(A, 2)$ and the inner left lancet arch $(A, 1)$ share the **exact same center $A$**! They form a concentric annulus of radial thickness $2 - 1 = 1$!
- Therefore, the crowning oculus circle $(C_{\text{oc}}, r_{\text{oc}})$ is **simultaneously tangent to ALL FOUR arches** (both lancets below and both sides of the great arch above) when:
  $$r_{\text{oc}} = \frac{2 - 1}{2} = 0.5 = \frac{1}{4}\text{span}, \qquad |A C_{\text{oc}}| = |B C_{\text{oc}}| = 1 + 0.5 = 1.5 = \frac{3}{4}\text{span}$$
- **Mason's Two-Click Compass Solution**: Having already bisected the right lancet base $OB$ at $M_R(0.5, 0)$, the mason simply plants the compass at $A(-1,0)$, opens to $M_R(0.5, 0)$ (exact distance $1.5$!), and swings up to the central axis to plant $C_{\text{oc}}(0, \frac{\sqrt{5}}{2})$!

---

## 7. Evolution of Gothic Window & Panel Mechanisms

1. **Plate Tracery (c. 1150–1210 — Chartres Nave)**: Stone wall pierced with discrete punched openings (twin lancets + separate round oculus cut through a flat tympanum).
2. **Geometric Bar Tracery (c. 1210–1290 — Reims, Sainte-Chapelle, Westminster, Lincoln Angel Choir)**: Slender molded stone mullions (*meneaux*) rise into arches and divide into foils constructed from fixed, non-inflecting circles (*ad triangulum* and *ad quadratum*).
3. **Intersecting "Y" Tracery (c. 1280–1310 — Exeter, Wells)**: Window sill divided into $k$ equal lights ($k = 2, 3, 4$); mullions continue upward along **parallel concentric curves of identical radius** swept from the outer jambs and sub-mullion bases, crossing one another cleanly to generate a lattice of curved lozenges.
4. **Reticulated & Curvilinear / Decorated Tracery (c. 1310–1360 — Carlisle Choir, Ely Octagon, Lincoln Bishop's Eye)**: By applying the **External Tangent-Center Theorem** across regular square or triangular grids, circles are replaced by continuous **ogee nets** (reticulated honeycomb of *vesica* eyelets) and organic leaf-shapes.
5. **Flamboyant & Late German *Fischblasen* Tracery (c. 1370–1530 — Rouen St-Maclou, Troyes, Milan, Strasbourg, Nuremberg)**: Asymmetric flame-like **mouchettes** (curved daggers with one pointed tail and one rounded head) and **soufflets** (double-ended cusped diamonds), often spinning dynamically around a central hub in 3-fold **triskeles** or 4-fold **fish-bladder (*Fischblasen*) pinwheels**.
6. **Perpendicular Tracery (c. 1350–1530 — Gloucester, King's College Chapel)**: Vertical mullions shoot unbroken straight up into a depressed **Four-Centered Tudor Arch**, braced by horizontal **transoms**.

---

## 8. Decoding Robert William Billings' Plates (Carlisle 1842 & *Infinity of Design* 1849)

The 19th-century architectural draughtsman **Robert William Billings (1813–1874)** made one of the greatest discoveries in Gothic scholarship when surveying the carved oak screens of **Carlisle Cathedral** (*Illustrations of Geometric Tracery*, 1842) and publishing *The Infinity of Geometric Design Exemplified* (1849) and *The Power of Form Applied to Geometric Tracery* (1851).

Billings proved visually — by engraving the **compass skeleton in the upper half** and the **finished 3D molded tracery in the lower half** — that seemingly freehand, organic Flamboyant carvings arise from **astonishingly simple underlying circle lattices**:

1. **Lattice of Intersecting Quadrant Arcs (Carlisle Plates II & XV)**:
   - On a $2 \times 2$ or $4 \times 4$ square grid, sweeping equal-radius quadrant/semicircle arcs from grid intersections carves out alternating **spherical triangles** (filled with tangent trefoils) and **concave lozenges** (filled with quatrefoils).
2. **Circle-and-Ogee Flowing Ribbons (Carlisle Plates III, IV, V & VI)**:
   - Equal circles placed on alternating grid nodes are wrapped by sweeping S-curve ribbons whose centers lie at the dual grid nodes — every dotted arrow in Billings' plates traces the exact **line of centers** across the point of ogee inflection!
3. **Pythagorean Pinwheel & Eyelet Panel (Carlisle Plate VII)**:
   - Four small eyelet circles sit at the quadrant centers $(\pm \frac{1}{2}, \pm \frac{1}{2})$. Sweeping four arcs from centers offset along the axes (such as the exact $3\text{-}4\text{-}5$ Pythagorean center $(\frac{7}{8}, 0)$ for eyelet radius $\frac{1}{4}$, where $|KE_1| = \sqrt{(\frac{3}{8})^2 + (\frac{4}{8})^2} = \frac{5}{8} = \frac{7}{8} - \frac{2}{8}$) makes four pointed petals spiral tangentially into each eyelet rim!
4. **Four-Fold Swirling *Fischblasen* Wheel (Carlisle Plate XIV)**:
   - Inside an oculus $(O, R)$ divided by cardinal axes $N, E, S, W$, four circles of half-radius $R/2$ are centered at the four midpoint radii $(\pm R/2, 0)$ and $(0, \pm R/2)$. Retaining **only the leading semicircle** of each (e.g., upper half of East, left half of North, lower half of West, right half of South) creates **four congruent swirling teardrops** that meet tangentially at $O$ and kiss the outer oculus tangentially at $N, E, S, W$!
5. **Billings' *Infinity of Design* Roundels (Designs XV–XX)**:
   - Billings demonstrated **100 completely distinct Flamboyant rose roundels** generated from just **two primary 3-fold foundations**:
     - **Foundation I (Designs XV–XVIII)**: Three overlapping circles of radius $R/2$ centered at distance $R/2$ along $120^\circ$ rays (all three passing through center $O$ and touching the outer rim). Striking secondary arcs of the **exact same radius $R/2$** from their pairwise intersections $I_1, I_2, I_3$ and rim points carves endlessly varied triskeles, cordiform hearts, and curved quatrefoils!
     - **Foundation II (Designs XIX–XX)**: Three mutually tangent circles of radius $(2\sqrt{3}-3)R$ packed inside $(O, R)$, each subdivided internally by asymmetric ogee S-curves whose two unequal sub-circles sum in diameter to the primary circle's diameter ($r_a + r_b = r_{\text{primary}}$)!

---

## 9. Multi-Order Stone Moldings: From Hairline Skeleton to 3D Cathedral Tracery

Why does a hairline geometric diagram look flat while Gothic stonework looks richly three-dimensional? Because medieval masons applied a **hierarchical molding offset** (*subordination of orders*) to the single-line geometric skeleton:

1. **Directing Centerline (*Trait Directeur*)**: The zero-thickness mathematical line or circle struck with straightedge and compass.
2. **Primary Order (*Premier Ordre*)**: Major structural arches, outer rose rings, and principal mullions are offset symmetrically on both sides of the centerline by half-width $w_1$, given deep $45^\circ$ chamfers or pear-shaped **roll-and-fillet** moldings that catch dramatic highlights and cast deep shadows.
3. **Secondary Order (*Deuxième Ordre*)**: Sub-lancets, ogee ribs, and medallion rings sit recessed slightly further back from the wall plane with narrower half-width $w_2 \approx w_1 / \sqrt{2}$.
4. **Tertiary Order (*Troisième Ordre* — Foliation & Cusps)**: Delicate inner foils and pointed **cusps** (*nez*) sit deepest in the window plane ($w_3 \approx w_1 / 2$), framing the leaded stained-glass *vitrail* directly. Because the cusps are recessed behind the primary circle, the eye simultaneously reads **both** the pure geometric circle **and** the floral trefoil/quatrefoil dancing inside it!
