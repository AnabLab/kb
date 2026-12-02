---
title: One automorphism of G_Q_3 scales the cyclotomic-kernel lines of Q_9 and Q_3(sqrt 3) by 4 and 7 modulo 9
kind: theorem
summary: 'A tame-trivial automorphism of $G_{\mathbb{Q}_3}$ scales the cyclotomic-kernel lines of $\mathbb{Q}_9$ and $\mathbb{Q}_3(\sqrt3)$ by $4$ and $7$ modulo $9$. So the joint image modulo $9$ contains the pairs $(t, t^{-1})$. No paired-idempotent substitution leaves them.'
tags: [local-fields, galois-groups, pro-p-groups]
edges:
  - {to: automorphisms-of-g-qp-realize-every-norm-one-scaling, label: uses, note: 'For $p = 3$: the automorphism $\bar\psi$ of $G/V_4$ in part 1, built from $\nu = P - Q$, and steps (a), (e) and (f) of its proof, run here for two characters at once. Its steps (b)–(d) use only that $\nu$ is central with $\nu^* = -\nu$ and $\omega(\nu) = 0$.'}
  - {to: stable-line-scaling-has-infinite-image-for-ramified-quadratic-extensions-of-qp, label: uses, note: 'For $K = \mathbb{Q}_3(\sqrt3)$: the character $b_K$ and the anti-$\eta$ homomorphism $f$ of part 1, and the values of $f$ and of $\eta$ on $\sigma, \tau$ in part 2 (a).'}
  - {to: automorphisms-of-the-galois-group-of-qp-scale-norm-one-units, label: uses, note: 'For $p = 3$: the character $b$ and the anticyclotomic $f$ (part 1), the values of $f$ (part 2 (b), (e)), and the idempotents $T_1$, $S_-$, $P$, $Q$ of part 2 (c) with their levels.'}
  - {to: one-step-lifting-criterion-for-automorphisms-of-p-adic-galois-groups, label: uses, note: 'Case 2 with $k = \mathbb{Q}_3$ and $i = 2$, for a set cut out by two congruences; its converse in the remark on level $V_3$.'}
  - {to: norm-one-units-of-q9-modulo-nine-under-automorphisms-of-g-q3, label: uses, note: 'Part 2, the automorphism of $G/V_3$ given by the idempotent $P$, in the remark on level $V_3$.'}
---

**Setting.** Let $G = G_{\mathbb{Q}_3}$. Use the presentation $G = F/N$ with $F = R \rtimes \Gamma$, the wild inertia group $V$, its filtration $V_j$, the ring $\Lambda = \mathbb{F}_3[[\Gamma]]$ with the anti-involution $\rho^* = \omega(\rho)\rho^{-1}$, and the restriction $\varphi : G \to \Gamma$, all as in [the every-scaling theorem](automorphisms-of-g-qp-realize-every-norm-one-scaling.md) with $p = 3$. So $\Gamma = \mathrm{Gal}(T/\mathbb{Q}_3)$ for the maximal tamely ramified extension $T$. It is generated topologically by $\sigma$ and $\tau$, with $\omega(\sigma) = 1$ and $\omega(\tau) = -1$. Call $\theta \in \mathrm{Aut}(G)$ *tame-trivial* if $\varphi \circ \theta = \varphi$. The tame-trivial automorphisms form a subgroup.

*The two fields.* Let $K_u = \mathbb{Q}_9$ and $K_r = \mathbb{Q}_3(\sqrt3)$, with quadratic characters $\chi_u, \chi_r : G \to \{\pm1\}$, which factor through $\Gamma$. Here $K_r$ is ramified, as $\sqrt3$ has valuation $\frac12$. Also $\mu_3 \not\subseteq K_r$: otherwise $\sqrt{-1} = \sqrt{-3}/\sqrt3 \in K_r$, so $K_r = \mathbb{Q}_3(\sqrt{-1})$, which is unramified because $X^2 + 1$ is irreducible over $\mathbb{F}_3$. By part 2 (c) of [the norm-one scaling theorem](automorphisms-of-the-galois-group-of-qp-scale-norm-one-units.md), $\chi_u(\sigma) = -1$ and $\chi_u(\tau) = 1$, and $\mathrm{Gal}(T/K_u)$ is generated topologically by $\sigma^2$ and $\tau$. Part 2 (a) of [the ramified theorem](stable-line-scaling-has-infinite-image-for-ramified-quadratic-extensions-of-qp.md), with $K = K_r$ and $\eta = \chi_r$, gives $\chi_r(\tau) = \chi_r(\sigma) = -1$. So $\chi_r = \omega\chi_u$, as both sides agree on $\sigma$ and $\tau$.

*The two scalings.*

- *For $K_u$.* Let $b_u = b$ and $f_u = f$ be as in part 1 of the norm-one scaling theorem, where $\chi = \chi_u$. So $f_u : G_{K_u} \to \mathbb{Z}_3$ is surjective with $f_u(gvg^{-1}) = \chi_u(g)f_u(v)$, and $f_u \circ \theta = b_u(\theta)f_u$ on $G_{K_u}$. By part 2 (b) and (e) there:
  - $f_u(\tau) = f_u(\sigma^2) = 0$;
  - $f_u(x_0) \in 3\mathbb{Z}_3$ and $f_u(V) = \mathbb{Z}_3$;
  - $f_u(\lambda\bar v) \equiv \chi_u(\lambda)f_u(v) \pmod 3$ for $\lambda \in \Lambda$, where $\bar v$ is the class of $v$ in $V/V_2$.
- *For $K_r$.* Let $b_r = b_{K_r}$ and $f_r = f$ be as in part 1 of the ramified theorem. So $f_r : G_{K_r} \to \mathbb{Z}_3$ is surjective with $f_r(gvg^{-1}) = \chi_r(g)f_r(v)$, and $f_r \circ \theta = b_r(\theta)f_r$ on $G_{K_r}$. By part 2 (a) there:
  - $f_r$ vanishes on $\Gamma \cap G_{K_r}$;
  - $f_r(x_0) \in 3\mathbb{Z}_3$ and $f_r(V) = \mathbb{Z}_3$;
  - $f_r(\lambda\bar v) \equiv \chi_r(\lambda)f_r(v) \pmod 3$.

Both $b_u$ and $b_r$ are homomorphisms $\mathrm{Aut}(G) \to \mathbb{Z}_3^\times$. As $V \subseteq G_{K_u} \cap G_{K_r}$ and $f_u, f_r$ are homomorphisms, they map $V_2$ into $3\mathbb{Z}_3$ and $V_3$ into $9\mathbb{Z}_3$. Let $\mathcal S$ be the subgroup of tame-trivial $\theta$ with $b_u(\theta) \equiv b_r(\theta) \equiv 1 \pmod 3$.

**Theorem.** This is proved here.

1. *A joint congruence.* Some tame-trivial $\theta \in \mathrm{Aut}(G)$ has $b_u(\theta) \equiv 4$ and $b_r(\theta) \equiv 7 \pmod 9$.
2. *The anti-diagonal.* The image of $\mathcal S$ under $\theta \mapsto (b_u(\theta), b_r(\theta)) \bmod 9$ is a subgroup of $(1 + 3\mathbb{Z}/9)^2$, a group of order $9$. It contains $\{(1,1), (4,7), (7,4)\} = \{(t, t^{-1})\}$, so it is either this subgroup or the whole group.

*Proof of part 2.* The $\theta$ of part 1 lies in $\mathcal S$, and the image is a subgroup because $b_u$ and $b_r$ are homomorphisms. It contains $(4,7)^2 = (16, 49) \equiv (7,4)$. As $4 \cdot 7 = 28 \equiv 1$, these three pairs are the $(t, t^{-1})$, and they form a subgroup of order $3$. A subgroup of a group of order $9$ containing it has order $3$ or $9$. $\square$

**Proof of part 1.**

*(a) The direction.* Let $P, Q \in \Lambda$ be the idempotents of part 2 (c) of the norm-one scaling theorem, for $p = 3$, and $\nu = P - Q$. By the Inputs of the every-scaling theorem, $\nu$ is central, $\nu^* = -\nu$, $\omega(\nu) = 0$ and $\chi_u(\nu) = 1$. For $\rho \in \Gamma$,
$$\chi_r(\rho^*) = \omega(\rho)\chi_r(\rho)^{-1} = \omega(\rho)\cdot\omega(\rho)\chi_u(\rho) = \chi_u(\rho),$$
since all these values are $\pm1$. The maps $\lambda \mapsto \chi_r(\lambda^*)$ and $\chi_u$ are continuous and $\mathbb{F}_3$-linear on $\Lambda$, and they agree on $\Gamma$, whose span is dense. So
$$\chi_r(\lambda^*) = \chi_u(\lambda)\qquad(\lambda \in \Lambda). \tag{1}$$
Hence $\chi_r(\nu) = -\chi_r(\nu^*) = -\chi_u(\nu) = -1$.

*(b) The automorphism of $G/V_4$.* Part 1 of the every-scaling theorem, for $p = 3$, gives an automorphism $\bar\psi$ of $G/V_4$ that fixes $\Gamma$ pointwise and sends the images of $x_1$ and $x_0$ to the images of $x_1y^3$ and $x_0z$. Here $y \in R$ has class $\nu\bar x_1$ in $R/R_2$, and $z \in R_3$. It commutes with the projection to $\Gamma$.

*(c) Reading both scalings modulo $9$ at one level.* Use the notation $\mathcal U$, $X_{\mathcal H}$, $X^i_{\mathcal H}$ and $A_{\mathcal H, j}$ of [the one-step lifting criterion](one-step-lifting-criterion-for-automorphisms-of-p-adic-galois-groups.md) for $X = G$. Here $p^s = 3$, as in step (a) of the every-scaling proof. Let $K_0 \subset T$ be the compositum of $\mathbb{Q}_3(\mu_3)$, $K_r$ and the unramified extension of degree $18$, and put $\mathcal H_0 = \mathrm{Gal}(T/K_0)$. Then $K_0/\mathbb{Q}_3$ is Galois and $\mu_3 \subset K_0$. Also $9$ divides $[K_0 : \mathbb{Q}_3]$, because the residue degree of $K_0$ is a multiple of $18$. So $\mathcal H_0 \in \mathcal U$. As $K_u$ is contained in the unramified extension of degree $18$, $X_{\mathcal H_0} = G_{K_0} \subseteq G_{K_u} \cap G_{K_r}$.

Let $\star \in \{u, r\}$. Since $f_\star$ is a homomorphism on $G_{K_0}$, it maps $X^1_{\mathcal H_0}$ into $3\mathbb{Z}_3$ and $X^2_{\mathcal H_0}$ into $9\mathbb{Z}_3$. So it induces $f_{\star,9} : X_{\mathcal H_0}/X^2_{\mathcal H_0} \to \mathbb{Z}/9$, which is onto because $f_\star(V) = \mathbb{Z}_3$. Each $g \in A_{\mathcal H_0, 2}$ maps $X_{\mathcal H_0}/X^2_{\mathcal H_0}$ onto itself. Let $S$ be the set of $g \in A_{\mathcal H_0, 2}$ with $f_{u,9} \circ g = 4f_{u,9}$ and $f_{r,9} \circ g = 7f_{r,9}$.

*Claim.* A tame-trivial $\theta$ induces an element of $S$ exactly when $b_u(\theta) \equiv 4$ and $b_r(\theta) \equiv 7 \pmod 9$. Indeed, $\theta$ maps $X_{\mathcal H_0} = \varphi^{-1}(\mathcal H_0)$ and its characteristic subgroup $X^2_{\mathcal H_0}$ onto themselves. On $X_{\mathcal H_0}$, $f_\star \circ \theta = b_\star(\theta)f_\star$. As $f_{\star,9}$ is onto, $f_{\star,9} \circ \bar\theta = \lambda f_{\star,9}$ holds exactly when $b_\star(\theta) \equiv \lambda \pmod 9$. This is the Claim of step (a) of the every-scaling proof, and of step (c) of the proof of part 2 of the ramified theorem, for both characters at once.

*(d) Two congruences.* Put $\varepsilon_u = 4$ and $\varepsilon_r = 7$, so that $\varepsilon_\star \equiv 1 + 3\chi_\star(\nu) \pmod 9$ by (a), where $\chi_\star(\nu) \in \{\pm1\}$ is read in $\mathbb{Z}$. The image of $y$ in $V/V_2$ is $\nu\bar x_1$, so $f_\star(y) \equiv \chi_\star(\nu)f_\star(x_1) \pmod 3$, and
$$f_\star(x_1y^3) = f_\star(x_1) + 3f_\star(y) \equiv \varepsilon_\star f_\star(x_1) \pmod 9.$$
Also $f_\star(x_0) \in 3\mathbb{Z}_3$ and $f_\star(z) \in f_\star(V_3) \subseteq 9\mathbb{Z}_3$. So $f_\star(x_0z) \equiv f_\star(x_0) \equiv \varepsilon_\star f_\star(x_0) \pmod 9$, because $\varepsilon_\star - 1 \in 3\mathbb{Z}$.

Both $f_\star \circ \bar\psi$ and $\varepsilon_\star f_\star$, modulo $9$, are homomorphisms $h : V/V_4 \to \mathbb{Z}/9$ with $h(gvg^{-1}) = \chi_\star(g)h(v)$ for $g \in G/V_4$. For $f_\star \circ \bar\psi$, this holds because $\chi_\star$ factors through $\Gamma$ and $\bar\psi$ commutes with the projection to $\Gamma$. The elements on which the two maps agree form a closed subgroup that is stable under conjugation and contains $x_0, x_1$. So the two maps agree on $V/V_4$, which is the closed normal subgroup generated by $x_0, x_1$.

Now $X_{\mathcal H_0}/V_4 = (V/V_4)\,\mathcal H_0$, and $\bar\psi$ fixes $\mathcal H_0 \subseteq \Gamma$ pointwise. Also $f_\star$ vanishes on $\mathcal H_0$:

- $\mathcal H_0$ lies in $\mathrm{Gal}(T/K_u)$, which is generated topologically by $\sigma^2$ and $\tau$, and $f_u(\sigma^2) = f_u(\tau) = 0$;
- $\mathcal H_0$ lies in $\Gamma \cap G_{K_r}$, on which $f_r$ vanishes.

So for $v \in V/V_4$ and $h \in \mathcal H_0$, $f_\star(\bar\psi(vh)) = f_\star(\bar\psi(v)) \equiv \varepsilon_\star f_\star(v) = \varepsilon_\star f_\star(vh) \pmod 9$. Hence the element of $A_{\mathcal H_0, 2}$ induced by $\bar\psi$ lies in $S$.

*(e) Lifting.* Let $\mathcal H \in \mathcal U$ with $\mathcal H \subseteq \mathcal H_0$. As $V \subseteq X_{\mathcal H}$, induction gives $V_{j+1} \subseteq X^j_{\mathcal H}$, so $V_4 \subseteq X^3_{\mathcal H} \subseteq X^2_{\mathcal H_0}$. Since $\bar\psi$ commutes with the projection to $\Gamma$, it maps $X_{\mathcal H}/V_4$ onto itself, hence also its characteristic subgroup $X^3_{\mathcal H}/V_4$. So it induces an element of $A_{\mathcal H, 3}$, whose image in $A_{\mathcal H_0, 2}$ is the element induced by $\bar\psi$, which lies in $S$ by (d). The $\mathcal H \subseteq \mathcal H_0$ in $\mathcal U$ are cofinal, as $\mathcal U$ is closed under finite intersections. Case 2 of the one-step lifting criterion, with $i = 2$ and this $S$, gives a tame-trivial $\theta \in \mathrm{Aut}(G)$ inducing an element of $S$. By the Claim in (c), $b_u(\theta) \equiv 4$ and $b_r(\theta) \equiv 7 \pmod 9$. $\square$

**Remarks.**

- *Every paired substitution stays on the anti-diagonal.* Let $\nu' \in \Lambda$ be central with $\nu'^* = -\nu'$ and $\omega(\nu') = 0$. Steps (b)–(d) of the proof of part 1 of the every-scaling theorem use only these three properties of $\nu$, so they give an automorphism of $G/V_4$ as in (b), with $\nu'$ in place of $\nu$. Steps (c)–(e) here, with $4$, $7$ and $\varepsilon_u, \varepsilon_r$ replaced by $1 + 3c_u$ and $1 + 3c_r$ for integers $c_\star$ representing $\chi_\star(\nu')$, then give a tame-trivial $\theta'$ with $b_\star(\theta') \equiv 1 + 3c_\star \pmod 9$. By (1), $\chi_r(\nu') = -\chi_r(\nu'^*) = -\chi_u(\nu')$, so $c_r \equiv -c_u \pmod 3$ and $b_u(\theta')b_r(\theta') \equiv 1 \pmod 9$. So this family reaches only the subgroup of part 2, and a pair outside it needs another construction. The link (1) between $\chi_u$ and $\chi_r$ comes from $\chi_r = \omega\chi_u$, so it needs $\omega$ to be quadratic, which happens only for $p = 3$.
- *One level down, $(4, 1)$ occurs.* Part 2 of [the modulo-nine entry](norm-one-units-of-q9-modulo-nine-under-automorphisms-of-g-q3.md) gives an automorphism $\bar\psi_P$ of $G/V_3$ that commutes with the projection to $\Gamma$, fixes $\sigma$, $\tau$ and $x_0$, and maps $x_1 \mapsto x_1y_P^3$, where $y_P$ has class $P\bar x_1$ in $V/V_2$. As $V_3 \subseteq X^2_{\mathcal H_0}$, it induces an element $g$ of $A_{\mathcal H_0, 2}$. The argument of (d), with $V_3$ in place of $V_4$, $z = 1$ and $P$ in place of $\nu$, gives $f_{u,9} \circ g = (1 + 3\chi_u(P))f_{u,9}$ and $f_{r,9} \circ g = (1 + 3\chi_r(P))f_{r,9}$. Here $\chi_u(P) = 1$ by part 2 (c) of the norm-one scaling theorem. And $\chi_r(P) = \chi_r(T_1)\chi_r(S_-) = 0$. Indeed, at the levels $\mathcal N \subseteq \ker\omega \cap \ker\chi_u$ used there, which lie in $\ker\chi_r$, the order $e$ of the image of $\tau$ is even because $\omega(\tau) = -1$, so $\chi_r(T_1) = \frac1e\sum_{i=0}^{e-1}(-1)^i = 0$. So the pair $(4, 1)$ is realized modulo $9$ by an automorphism of $G/V_3$. By case 2 of the one-step lifting criterion and its converse, some tame-trivial $\theta$ has $(b_u(\theta), b_r(\theta)) \equiv (4, 1) \pmod 9$ if and only if, for cofinally many $\mathcal H \subseteq \mathcal H_0$ in $\mathcal U$, some element of $A_{\mathcal H, 3}$ induces an element of the corresponding set. The automorphism $\bar\psi_P$ supplies elements of $A_{\mathcal H, 2}$ only. Step (c) of the every-scaling proof, which removes the defect of the relator modulo $R_4$ by correcting $x_0$, needs $\nu^* = -\nu$, whereas $P^* = Q$.
- *What is not claimed.* Whether the image in part 2 is the subgroup $\{(t, t^{-1})\}$ or all of $(1 + 3\mathbb{Z}/9)^2$ is not decided here, that is, whether some $\theta \in \mathcal S$ has $b_u(\theta)b_r(\theta) \not\equiv 1 \pmod 9$. [The independence theorem](automorphisms-of-g-q3-scale-the-lines-of-q9-and-q3-sqrt3-independently.md) decides it: a substitution with a commutator correction gives some $\theta \in \mathcal S$ with $(b_u(\theta), b_r(\theta)) \equiv (4, 1) \pmod 9$, so the image is the whole group. The proof here does not show that $\theta$ agrees with $\bar\psi$ modulo $V_4$.
- *Sources.* Everything is proved here from the linked entries, whose sources were not reopened. No novelty is claimed beyond the knowledgebase.
