:-dynamic generations/1.
:-dynamic population/1.
:-dynamic prob_crossover/1.
:-dynamic prob_mutation/1.
:-dynamic desired_solution/1.

% task(Id,ProcessTime,DueTime,PenaltyWeight).
task(t1,2,5,1).
task(t2,4,7,6).
task(t3,1,11,2).
task(t4,3,9,3).
task(t5,3,8,2).

% tasks(NTasks).
tasks(5).

% parameters initialization
initialize:-write('Number of new generations: '),read(NG), 			
    (retract(generations(_));true), asserta(generations(NG)),
	write('Population size: '),read(PS),
	(retract(population(_));true), asserta(population(PS)),
    write('Desired solution: '),read(DS),
	(retract(desired_solution(_));true), asserta(desired_solution(DS)),
	write('Probability of crossover (%):'), read(P1),
	PC is P1/100, 
	(retract(prob_crossover(_));true), 	asserta(prob_crossover(PC)),
	write('Probability of mutation (%):'), read(P2),
	PM is P2/100, 
	(retract(prob_mutation(_));true), asserta(prob_mutation(PM)).

generate:-
    story,
    initialize,
    generate_population(Pop),
    write('Pop='),write(Pop),nl,
    evaluate_population(Pop,PopValue),
    write('PopValue='),write(PopValue),nl,
    order_population(PopValue,PopOrd),
    generations(NG),
    get_time(StartTime),
    generate_generation(0,NG,PopOrd,StartTime).

generate_population(Pop):-
    population(PopSize),
    tasks(NumT),
    findall(Task,task(Task,_,_,_),TasksList),
    generate_population(PopSize,TasksList,NumT,Pop).

generate_population(0,_,_,[]):-!.
generate_population(PopSize,TasksList,NumT,[Ind|Rest]):-
    PopSize1 is PopSize-1,
    generate_population(PopSize1,TasksList,NumT,Rest),
    generate_individual(TasksList,NumT,Ind),
    not(member(Ind,Rest)).
generate_population(PopSize,TasksList,NumT,L):-
    generate_population(PopSize,TasksList,NumT,L).
    


generate_individual([G],1,[G]):-!.

generate_individual(TasksList,NumT,[G|Rest]):-
    NumTemp is NumT + 1, % to use with random
    random(1,NumTemp,N),
    remove(N,TasksList,G,NewList),
    NumT1 is NumT-1,
    generate_individual(NewList,NumT1,Rest).

remove(1,[G|Rest],G,Rest).
remove(N,[G1|Rest],G,[G1|Rest1]):- N1 is N-1,
            remove(N1,Rest,G,Rest1).


evaluate_population([],[]).
evaluate_population([Ind|Rest],[Ind*V|Rest1]):-
    evaluate(Ind,V),
    evaluate_population(Rest,Rest1).

evaluate(Seq,V):- evaluate(Seq,0,V).

evaluate([ ],_,0).
evaluate([T|Rest],Inst,V):-
    task(T,Dur,Due,Pen),
    FinInst is Inst+Dur,
    evaluate(Rest,FinInst,VRest),
    ((FinInst =< Due,!, VT is 0) ; (VT is (FinInst-Due)*Pen)),
    V is VT+VRest.

order_population(PopValue,PopValueOrd):-
    bsort(PopValue,PopValueOrd).

bsort([X],[X]):-!.
bsort([X|Xs],Ys):-
    bsort(Xs,Zs),
    bchange([X|Zs],Ys).


bchange([X],[X]):-!.

bchange([X*VX,Y*VY|L1],[Y*VY|L2]):-
    VX>VY,!,
    bchange([X*VX|L1],L2).

bchange([X|L1],[X|L2]):-bchange(L1,L2).
    
generate_generation(G,G,Pop,_):-!,
    nl, write('------------------------------------------------------------------------------------------------------------------------'),nl,
	write('Generation '), write(G), write(':'), nl, write(Pop), nl.
generate_generation(N,G,Pop,StartTime):-
    desired_solution(DesiredSolution),
    nl, write('------------------------------------------------------------------------------------------------------------------------'),nl,
	write('Generation '), write(N), write(':'), nl, write(Pop), nl, nl, 
    
    write('########### WARRIORS IMPROVMENTS ##########'), nl,
    random_permutation(Pop, PopPermutated), write('Pop permutated for next crossover: '), write(PopPermutated), nl,  %Avoid crossover sequence allways between elements in previously defined pairs.
    crossover(PopPermutated,NPop1),   %replace Pop by PopPermutated
	mutation(NPop1,NPop),
	evaluate_population(NPop,NPopValue),
	order_population(NPopValue,NPopOrd),

    append(Pop, NPopOrd, MergedGenerations), 
    order_population(MergedGenerations, [Better|RestMergedOrd]), write('Merged generations: '), write([Better|RestMergedOrd]), nl,
    write('Better: '), write(Better), write(' (PASSES TO NEXT GENERATION)'), nl,

    selection(RestMergedOrd, Selected),
    % Verify if Better is a member of Selected
    (   (member(Better, Selected) ->  write('Better is a member of Selected'), nl,
        write('########### WARRIORS IMPROVMENTS ##########'), nl, nl,
        %Verify if the solution was reached: Stop condition 1.
        get_cost(Better, Cost),
        (Cost =< DesiredSolution ->
            write('Solution reached: Better cost is less than or equal to the desired solution.'), nl,
            !
        ;   
            %Time validation: Stop condition 2
            get_time(CurrentTime),
            ElapsedTime is CurrentTime - StartTime,
                (   ElapsedTime > 10 ->
                    write('Time limit exceeded: 10 seconds have passed.'), nl,
                    ! 
                ;   
                    write('Continuing: Better cost is greater than the desired solution.'), nl,
                    write('########### WARRIORS IMPROVMENTS ##########'), nl, nl,
                    N1 is N+1,
                    generate_generation(N1, G, Selected, StartTime)
                )
            )
        )
    ;   (write('Better is not a member of Selected'),nl,
        replace_first(Better, Selected, FixedGeneration), 
        write('Fixed Generation: '), write(FixedGeneration), nl),
        %Verify if the solution was reached: Stop condition 1.
        get_cost(Better, Cost),
        (Cost =< DesiredSolution ->
            write('Solution reached: Better cost is less than or equal to the desired solution.'), nl,
            !
        ;   
            %Time validation: Stop condition 2
            get_time(CurrentTime),
            ElapsedTime is CurrentTime - StartTime,
            (   ElapsedTime > 1 ->
                write('Time limit exceeded: 10 seconds have passed.'), nl,
                ! 
            ;   
                write('Continuing: Better cost is greater than the desired solution.'), nl,
                write('########### WARRIORS IMPROVMENTS ##########'), nl, nl,
                N1 is N+1,
                generate_generation(N1, G, FixedGeneration, StartTime)
            )
        )
    ).



generate_crossover_points(P1,P2):- generate_crossover_points1(P1,P2).

generate_crossover_points1(P1,P2):-
	tasks(N),
	NTemp is N+1,
	random(1,NTemp,P11),
	random(1,NTemp,P21),
	P11\==P21,!,
	((P11<P21,!,P1=P11,P2=P21);P1=P21,P2=P11).
generate_crossover_points1(P1,P2):-
	generate_crossover_points1(P1,P2).


crossover([ ],[ ]).
crossover([Ind*_],[Ind]).
crossover([Ind1*_,Ind2*_|Rest],[NInd1,NInd2|Rest1]):-
	generate_crossover_points(P1,P2),
	prob_crossover(Pcruz),random(0.0,1.0,Pc),
	((Pc =< Pcruz,!,
        cross(Ind1,Ind2,P1,P2,NInd1),
	  cross(Ind2,Ind1,P1,P2,NInd2))
	;
	(NInd1=Ind1,NInd2=Ind2)),
	crossover(Rest,Rest1).

fillh([ ],[ ]).

fillh([_|R1],[h|R2]):-
	fillh(R1,R2).

sublist(L1,I1,I2,L):-I1 < I2,!,
    sublist1(L1,I1,I2,L).

sublist(L1,I1,I2,L):-sublist1(L1,I2,I1,L).

sublist1([X|R1],1,1,[X|H]):-!, fillh(R1,H).

sublist1([X|R1],1,N2,[X|R2]):-!,N3 is N2 - 1,
	sublist1(R1,1,N3,R2).

sublist1([_|R1],N1,N2,[h|R2]):-N3 is N1 - 1,
		N4 is N2 - 1,
		sublist1(R1,N3,N4,R2).

rotate_right(L,K,L1):- tasks(N),
	T is N - K,
	rr(T,L,L1).

rr(0,L,L):-!.

rr(N,[X|R],R2):- N1 is N - 1,
	append(R,[X],R1),
	rr(N1,R1,R2).

remove([],_,[]):-!.

remove([X|R1],L,[X|R2]):- not(member(X,L)),!,
        remove(R1,L,R2).

remove([_|R1],L,R2):-
    remove(R1,L,R2).

insert([],L,_,L):-!.
insert([X|R],L,N,L2):-
    tasks(T),
    ((N>T,!,N1 is N mod T);N1 = N),
    insert1(X,N1,L,L1),
    N2 is N + 1,
    insert(R,L1,N2,L2).


insert1(X,1,L,[X|L]):-!.
insert1(X,N,[Y|L],[Y|L1]):-
    N1 is N-1,
    insert1(X,N1,L,L1).

cross(Ind1,Ind2,P1,P2,NInd11):-
    sublist(Ind1,P1,P2,Sub1),
    tasks(NumT),
    R is NumT-P2,
    rotate_right(Ind2,R,Ind21),
    remove(Ind21,Sub1,Sub2),
    P3 is P2 + 1,
    insert(Sub2,Sub1,P3,NInd1),
    removeh(NInd1,NInd11).


removeh([],[]).

removeh([h|R1],R2):-!,
    removeh(R1,R2).

removeh([X|R1],[X|R2]):-
    removeh(R1,R2).

mutation([],[]).
mutation([Ind|Rest],[NInd|Rest1]):-
	prob_mutation(Pmut),
	random(0.0,1.0,Pm),
	((Pm < Pmut,!,mutacao1(Ind,NInd));NInd = Ind),
	mutation(Rest,Rest1).

mutacao1(Ind,NInd):-
	generate_crossover_points(P1,P2),
	mutacao22(Ind,P1,P2,NInd).

mutacao22([G1|Ind],1,P2,[G2|NInd]):-
	!, P21 is P2-1,
	mutacao23(G1,P21,Ind,G2,NInd).
mutacao22([G|Ind],P1,P2,[G|NInd]):-
	P11 is P1-1, P21 is P2-1,
	mutacao22(Ind,P11,P21,NInd).

mutacao23(G1,1,[G2|Ind],G2,[G1|Ind]):-!.
mutacao23(G1,P,[G|Ind],G2,[G|NInd]):-
	P1 is P-1,
	mutacao23(G1,P1,Ind,G2,NInd).

story:- 
    write('Let me tell you a story my friend:'), nl,
    write('In 2024 a.C. , an ALGAV generic algorithm was a mess.'), nl,
    write('Five legendary code warriors were called to WAR to fix the algorithm.'), nl, 
    write('The battle was hard, but every bug and runtime error was defeated.'), nl,
    write('Even the worst logical monsters could not withstand the skill and determination of the warriors.'), nl,
    write('*************To tell you the story, let s get back to SPARTA************************'), nl, nl,

    write('...'), nl,
    write('...'), nl,
    write('...'), nl,nl,

    write('SPARTA - 2024 a.C.'), nl, nl.

%NOT ELITIST SELECTION METHOD
selection(List, Selected) :- 
    nl, write('SELECTION METHOD (NOT ELITIST)'), nl, nl,
    write('1st step: Remove duplicated'), nl,
    remove_duplicated(List, ListNoDup),
    write(ListNoDup), nl, nl,

    calculate_p(P),
    write('2nd step: Sort remaining list and pass the top '), write(P), write(' members to next generation.'), nl,
    order_population(ListNoDup, ListNoDupSorted),
    write('Sorted List without dups: '),write(ListNoDupSorted), nl,
    reverse(ListNoDupSorted, ListNoDupReversed),
    pass_top_elements(ListNoDupReversed, P, WorstPassed, Remaining),
    order_population(WorstPassed, WorstPassedSorted),
    order_population(Remaining, RemainingSorted),
    write('Sorted List without first '), write(P), write(' elements: '),write(RemainingSorted), nl,
    write('Worst elements: '), write(WorstPassedSorted), write('(PASSES TO NEXT GENERATION)'), nl, nl,

    write('3rd step: Give random scores to remaining elements '), nl,
    calculate_random_score(RemainingSorted, RemainingSortedWithRandomScore),
    sort_by_score(RemainingSortedWithRandomScore, RemainingSortedWithRandomScoreSorted),
    write(RemainingSortedWithRandomScoreSorted), nl,
    population(Population),
    N is Population - P,
    remove_scores(RemainingSortedWithRandomScoreSorted, ListSortedByScoresWithoutScores),
    write('List without scores: '),write(ListSortedByScoresWithoutScores),nl,nl,

    write('4th step: Get first N-P elements sorted by random score. N-P is '),write(Population),write('-'), write(P), write('= '), write(N),nl,
    get_first_elements(ListSortedByScoresWithoutScores, N, BestPassed),
    write('Best elements by random score: '), write(BestPassed), write(' (PASSES TO NEXT GENERATION)'), nl,nl,

    write('5th step: Append worst P elements with best N-P elements (according to random scores).'),nl,
    append(WorstPassedSorted, BestPassed, Passed),
    order_population(Passed, Selected),
    write('Next generation: '), write(Selected), nl,
    write('END OF SELECTION METHOD'),nl,nl.
    
    

remove_duplicated([], []).

remove_duplicated([H|T], ListNoDup) :-
    member(H, T),
    remove_duplicated(T, ListNoDup).

remove_duplicated([H|T], [H|ListNoDup]) :-
    \+ member(H, T),
    remove_duplicated(T, ListNoDup).

calculate_p(P) :- 
    population(Population),
    Temp is Population * 0.3,
    P is round(Temp).

pass_top_elements(List, 0, [], List) :- !.
pass_top_elements([], _, [], []).

pass_top_elements([H|T], P, [H|Passed], Remaining) :-
    P > 0,
    P1 is P - 1,
    pass_top_elements(T, P1, Passed, Remaining).



calculate_random_score([], []).

calculate_random_score([List*Pen|T], [Score-List*Pen|Result]) :-
    random(0.0, 1.0, RandomFactor),   
    ScoreFloat  is Pen * RandomFactor, 
    round_to_two_decimal_places(ScoreFloat, Score),
    calculate_random_score(T, Result).

round_to_two_decimal_places(Number, Rounded) :-
    Temp is Number * 100, 
    TempRounded is round(Temp), 
    Rounded is TempRounded / 100.  

sort_by_score(RemainingSortedWithRandomScore, SortedByScore) :-
    map_to_key(RemainingSortedWithRandomScore, KeyValueList),
    sort(KeyValueList, SortedKeyValueList),
    extract_sorted(SortedKeyValueList, SortedByScore).

map_to_key([], []).
map_to_key([Score-List*Pen|T], [Score-(Score-List*Pen)|KeyValueT]) :-
    map_to_key(T, KeyValueT).

extract_sorted([], []).
extract_sorted([_Score-(Element)|T], [Element|ResultT]) :-
    extract_sorted(T, ResultT).

remove_scores([], []).
remove_scores([_-List*Pen | T], [List*Pen | Result]) :-
    remove_scores(T, Result).

get_first_elements(_, 0, []) :- !.            
get_first_elements([], _, []).                
get_first_elements([Head|Tail], N, [Head|Rest]) :-
    N > 0,                                    
    N1 is N - 1,                              
    get_first_elements(Tail, N1, Rest).       

replace_first(_, [], []). 
replace_first(NewElement, [_|Tail], [NewElement|Tail]).

get_cost(_*Cost, Cost).