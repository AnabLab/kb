---
title: Do the three quadratic scalings of automorphisms of G_Q_p split over the principal units?
kind: problem
summary: 'For $p \ge 5$, does the scaling map $B = (b_u, b_+, b_-)$ from tame-trivial automorphisms of $G_{\mathbb{Q}_p}$ onto $(\mathbb{Z}_p^\times)^3$ have a continuous homomorphic section over $(1+p\mathbb{Z}_p)^3$? Equivalently, are there three commuting lifts of independent principal scalings?'
tags: [local-fields, galois-groups, pro-p-groups]
edges:
  - {to: automorphisms-of-g-qp-scale-the-stable-lines-of-the-three-quadratic-extensions-independently, label: motivated-by, note: 'Its part 4 shows that $B$ is onto; its proof multiplies separately built lifts and gives no relation between them.'}
---

**Question.** Let $p \ge 5$, $G = G_{\mathbb{Q}_p}$, and let $\mathcal T$ be the group of automorphisms of $G$ that induce the identity on the tame quotient. Let $B = (b_u, b_+, b_-) : \mathcal T \to (\mathbb{Z}_p^\times)^3$ record the factors by which an automorphism scales the cyclotomic-kernel lines of the unramified quadratic extension of $\mathbb{Q}_p$ and of its two ramified quadratic extensions, as in [the three-scalings theorem](automorphisms-of-g-qp-scale-the-stable-lines-of-the-three-quadratic-extensions-independently.md), which shows that $B$ is onto. Is there a continuous homomorphism $s : (1 + p\mathbb{Z}_p)^3 \to \mathcal T$ with $B \circ s = \mathrm{id}$?

By part 4 (b) of [the splitting theorem](three-quadratic-scalings-of-g-qp-split-over-subgroups-with-procyclic-principal-part.md), this is the same as asking for pairwise commuting $\theta_u, \theta_+, \theta_- \in \mathcal T$ with $b_j(\theta_i) \equiv 1 + p\delta_{ij} \pmod{p^2}$ for all $i, j$. Such a section would give a closed subgroup of $\mathcal T$ isomorphic to $\mathbb{Z}_p^3$ that scales the three lines by independently prescribed principal units. A stronger form asks for a section over all of $(\mathbb{Z}_p^\times)^3$.

This is the question of [research issue 693](https://github.com/AnabLab/kb/issues/693).

**Known.** By [the splitting theorem](three-quadratic-scalings-of-g-qp-split-over-subgroups-with-procyclic-principal-part.md), $B$ has a continuous homomorphic section over every closed subgroup of $(\mathbb{Z}_p^\times)^3$ whose intersection with $(1+p\mathbb{Z}_p)^3$ is procyclic, in particular over the torsion subgroup $\mu_{p-1}^3$. Every principal triple is realized by an automorphism that induces the identity on $G/V_2$ and commutes with any prescribed finite subgroup of $\mathrm{Aut}(G)$ of order prime to $p$. The substitutions from which the lifts in the three-scalings theorem start commute modulo $V_4$. So the question is only about commutation between lifts of two or three independent principal scalings.

**What an answer needs.** The lifts available in the knowledgebase come from [the one-step lifting criterion](one-step-lifting-criterion-for-automorphisms-of-p-adic-galois-groups.md), which lifts one automorphism at a time by compactness. A positive answer needs commuting lifts, for instance through a lifting argument for actions of $\mathbb{Z}_p^3$ on the finite quotients of $G$. A negative answer needs an obstruction that holds for every triple with the given residues, such as a finite quotient of $G$ at which no commuting triple of automorphisms induced from $\mathrm{Aut}(G)$ has them.
