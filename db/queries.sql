/*Tutte le rilevazioni con il nome dell'attrazione, dalla più recente.
Tutte le attrazioni con il numero di rilevazioni, comprese quelle con zero. Prova prima con JOIN e poi con LEFT JOIN, e osserva cosa succede all'attrazione senza rilevazioni.
L'attesa media per attrazione, arrotondata a un decimale. */

select a.nome, t.minuti, t.rilevato_alle
from attrazioni a
join tempi_attesa t on a.id=t.attrazione_id
order by t.rilevato_alle desc; 

select a.nome, count(t.id) as rilevazioni
from attrazioni a
left join tempi_attesa t on a.id=t.attrazione_id
group by a.id, a.nome;

select a.nome, round((avg(t.minuti)),1) as media
from attrazioni a
left join tempi_attesa t on a.id=t.attrazione_id
group by a.id, a.nome;

with ultime as (SELECT DISTINCT ON (attrazione_id) attrazione_id, minuti, rilevato_alle
FROM tempi_attesa
ORDER BY attrazione_id, rilevato_alle DESC)

select a.nome,a.stato,u.minuti,u.rilevato_alle
from attrazioni a join ultime u on a.id=u.attrazione_id
where a.stato='aperta' and u.minuti<15
order by a.nome;