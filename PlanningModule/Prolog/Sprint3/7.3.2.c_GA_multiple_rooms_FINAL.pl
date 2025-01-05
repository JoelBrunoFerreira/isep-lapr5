:- dynamic availability/3.
:- dynamic agenda_staff/3.
:- dynamic agenda_staff1/3.
:-dynamic agenda_operation_room/3.
:-dynamic agenda_operation_room1/3.
:-dynamic better_sol/5.
:-dynamic get_counter/1.
:-dynamic visited_surgeries/1.

:-dynamic generations/1.
:-dynamic population/1.
:-dynamic prob_crossover/1.
:-dynamic prob_mutation/1.
:-dynamic desired_solution/1.
:-dynamic num_surgeries/1.
:-dynamic room_assignment/2.


%----------------------------------------   DATA    --------------------------------------------------------------------------------------------------%

agenda_staff(d001,20241028,[(720,790,m01),(1080,1140,c01)]).
agenda_staff(d002,20241028,[(850,900,m02),(901,960,m02),(1380,1440,c02)]).
agenda_staff(d003,20241028,[(720,790,m01),(910,980,m02)]).
agenda_staff(d004,20241028,[(850,900,m02),(940,980,c04)]).

timetable(d001,20241028,(480,1200)).
timetable(d002,20241028,(500,1440)).
timetable(d003,20241028,(520,1320)).
timetable(d004,20241028,(620,1020)).

staff(d001,doctor,orthopaedist,[so2,so3,so4]).
staff(d002,doctor,orthopaedist,[so2,so3,so4]).
staff(d003,doctor,orthopaedist,[so2,so3,so4]).
staff(d004,doctor,orthopaedist,[so2,so3,so4]).

%surgery(SurgeryType,TAnesthesia,TSurgery,TCleaning).
surgery(so2,45,60,45).
surgery(so3,45,90,45).
surgery(so4,45,75,45).

surgery_id(so100001,so2).
surgery_id(so100002,so3).
surgery_id(so100003,so4).
surgery_id(so100004,so2).
surgery_id(so100005,so4).
surgery_id(so100006,so2).
surgery_id(so100007,so3).
surgery_id(so100008,so2).
surgery_id(so100009,so2).
%surgery_id(so100010,so2).
%surgery_id(so100011,so4).
%surgery_id(so100012,so2).
%surgery_id(so100013,so2).

assignment_surgery(so100001,d001).
assignment_surgery(so100002,d002).
assignment_surgery(so100003,d003).
assignment_surgery(so100004,d001).
assignment_surgery(so100004,d002).
assignment_surgery(so100005,d002).
assignment_surgery(so100005,d003).
assignment_surgery(so100006,d001).
assignment_surgery(so100007,d003).
assignment_surgery(so100008,d004).
assignment_surgery(so100008,d003).
%assignment_surgery(so100009,d002).
%assignment_surgery(so100009,d004).
%assignment_surgery(so100010,d003).
%assignment_surgery(so100011,d001).
%assignment_surgery(so100012,d001).
%assignment_surgery(so100013,d004).

agenda_operation_room(or1,20241028,[(520,579,so100000),(1000,1059,so099999)]).
agenda_operation_room(or2,20241028,[(400,500,so000097),(900,959,so000098)]).
agenda_operation_room(or3,20241028,[]).

print_assignments :-
    findall((Surgery, Room), room_assignment(Surgery, Room), Assignments),
    print_assignment_list(Assignments).

print_assignment_list([]).
print_assignment_list([(Surgery, Room) | Rest]) :-
    format('Surgery ~w is assigned to Room ~w~n', [Surgery, Room]),
    print_assignment_list(Rest).

room_auto_assign :-
    retractall(room_assignment(_, _)), 
    findall(Surgery, surgery_id(Surgery, _), Surgeries), 
    findall(Room, agenda_operation_room(Room, _, _), Rooms), 
    assign_sequential(Surgeries, Rooms, 0),
    print_assignments.
    
assign_sequential([], _, _).
assign_sequential([Surgery | RestSurgeries], Rooms, Index) :-
    length(Rooms, RoomCount),
    CurrentRoomIndex is Index mod RoomCount, 
    nth0(CurrentRoomIndex, Rooms, Room), 
    assertz(room_assignment(Surgery, Room)), 
    NextIndex is Index + 1,
    assign_sequential(RestSurgeries, Rooms, NextIndex).

count_surgeries :-
    findall(ID, surgery_id(ID, _), Surgeries),
    length(Surgeries, N),
    retractall(num_surgeries(_)), 
    assertz(num_surgeries(N)).   


%--------------------------------------------------     GENERIC ALGORITHM (Sprint 3)    -----------------------------------------------------------------%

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
    count_surgeries,
    num_surgeries(N),
    (N =< 8 -> obtain_better_sol(or1,20241028,_,_,_)
    ;
    room_auto_assign,
    initialize,
    findall(Room,agenda_operation_room(Room,_,_), Rooms),
    generic_algorithm(Rooms)).

generic_algorithm([]) :-!.
generic_algorithm([Room|Rest]):-
    write('OPERATION ROOM: '), write(Room),nl,
    generate_population(Room, Pop),
    write('Pop='),write(Pop),nl,
    evaluate_population(Room,Pop,PopValue),
    write('PopValue='),write(PopValue),nl,
    order_population(PopValue,PopOrd),
    generations(NG),
    get_time(StartTime),
    %generate_generation(Room,0,NG,PopOrd,StartTime), !,
    generic_algorithm(Rest).

generate_population(Room,Pop):-
    population(PopSize),
    findall(Surgery,(surgery_id(Surgery,_),room_assignment(Surgery,Room)),Surgeries),
    length(Surgeries,NumS),
    generate_population(PopSize,Surgeries,NumS,Pop).

generate_population(0,_,_,[]):-!.
generate_population(PopSize,SurgeriesList,NumS,[Ind|Rest]):-
    PopSize1 is PopSize-1,
    generate_population(PopSize1,SurgeriesList,NumS,Rest),
    generate_individual(SurgeriesList,NumS,Ind),
    not(member(Ind,Rest)).
generate_population(PopSize,SurgeriesList,NumS,L):-
    generate_population(PopSize,SurgeriesList,NumS,L).
    


generate_individual([G],1,[G]):-!.

generate_individual(SurgeriesList,NumS,[G|Rest]):-
    NumTemp is NumS + 1, % to use with random
    random(1,NumTemp,N),
    remove(N,SurgeriesList,G,NewList),
    NumT1 is NumS-1,
    generate_individual(NewList,NumT1,Rest).

remove(1,[G|Rest],G,Rest).
remove(N,[G1|Rest],G,[G1|Rest1]):- N1 is N-1,
            remove(N1,Rest,G,Rest1).


evaluate_population(_,[],[]).
evaluate_population(Room,[Ind|Rest],[Ind*V|Rest1]):-
    evaluate(Room,Ind,V),
    evaluate_population(Room,Rest,Rest1).

evaluate(_,[], 0).
evaluate(Room,Ind,V) :-
    book_to_evaluate(Room,20241028,Ind,_,_,TFinOp),
    V is TFinOp.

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

%generate_generation(Room,0,NG,PopOrd,StartTime),
    
generate_generation(_,G,G,Pop,_):-!,
    nl, write('------------------------------------------------------------------------------------------------------------------------'),nl,
	write('Generation '), write(G), write(':'), nl, write(Pop), nl.
generate_generation(Room,G,Pop,StartTime):-
    desired_solution(DesiredSolution),
    nl, write('------------------------------------------------------------------------------------------------------------------------'),nl,
	write('Generation '), write(N), write(':'), nl, write(Pop), nl, nl, 
    
    write('########### WARRIORS IMPROVMENTS ##########'), nl,
    random_permutation(Pop, PopPermutated), write('Pop permutated for next crossover: '), write(PopPermutated), nl,  %Avoid crossover sequence allways between elements in previously defined pairs.
    crossover(PopPermutated,NPop1),   %replace Pop by PopPermutated
	mutation(NPop1,NPop),
	evaluate_population(Room,NPop,NPopValue),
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
	num_surgeries(N),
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

rotate_right(L,K,L1):- num_surgeries(N),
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
    num_surgeries(T),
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
    num_surgeries(NumT),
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




%------------------------------- Sprint2 Code -> Used to evaluate each solution ----------------------------------------------------%

find_free_agendas(Date):-retractall(availability(_,_,_)),findall(_,(agenda_staff(D,Date,L),free_agenda0(L,LFA),adapt_timetable(D,Date,LFA,LFA2),assertz(availability(D,Date,LFA2))),_).


free_agenda0([],[(0,1440)]).
free_agenda0([(0,Tfin,_)|LT],LT1):-!,free_agenda1([(0,Tfin,_)|LT],LT1).
free_agenda0([(Tin,Tfin,_)|LT],[(0,T1)|LT1]):- T1 is Tin-1,
    free_agenda1([(Tin,Tfin,_)|LT],LT1).

free_agenda1([(_,Tfin,_)],[(T1,1440)]):-Tfin\==1440,!,T1 is Tfin+1.
free_agenda1([(_,_,_)],[]).
free_agenda1([(_,T,_),(T1,Tfin2,_)|LT],LT1):-Tx is T+1,T1==Tx,!,
    free_agenda1([(T1,Tfin2,_)|LT],LT1).
free_agenda1([(_,Tfin1,_),(Tin2,Tfin2,_)|LT],[(T1,T2)|LT1]):-T1 is Tfin1+1,T2 is Tin2-1,
    free_agenda1([(Tin2,Tfin2,_)|LT],LT1).


adapt_timetable(D,Date,LFA,LFA2):-timetable(D,Date,(InTime,FinTime)),treatin(InTime,LFA,LFA1),treatfin(FinTime,LFA1,LFA2).

treatin(InTime,[(In,Fin)|LFA],[(In,Fin)|LFA]):-InTime=<In,!.
treatin(InTime,[(_,Fin)|LFA],LFA1):-InTime>Fin,!,treatin(InTime,LFA,LFA1).
treatin(InTime,[(_,Fin)|LFA],[(InTime,Fin)|LFA]).
treatin(_,[],[]).

treatfin(FinTime,[(In,Fin)|LFA],[(In,Fin)|LFA1]):-FinTime>=Fin,!,treatfin(FinTime,LFA,LFA1).
treatfin(FinTime,[(In,_)|_],[]):-FinTime=<In,!.
treatfin(FinTime,[(In,_)|_],[(In,FinTime)]).
treatfin(_,[],[]).


intersect_all_agendas([Name],Date,LA):-!,availability(Name,Date,LA).
intersect_all_agendas([Name|LNames],Date,LI):-
    availability(Name,Date,LA),
    intersect_all_agendas(LNames,Date,LI1),
    intersect_2_agendas(LA,LI1,LI).

intersect_2_agendas([],_,[]).
intersect_2_agendas([D|LD],LA,LIT):-	intersect_availability(D,LA,LI,LA1),
					intersect_2_agendas(LD,LA1,LID),
					append(LI,LID,LIT).

intersect_availability((_,_),[],[],[]).

intersect_availability((_,Fim),[(Ini1,Fim1)|LD],[],[(Ini1,Fim1)|LD]):-
		Fim<Ini1,!.

intersect_availability((Ini,Fim),[(_,Fim1)|LD],LI,LA):-
		Ini>Fim1,!,
		intersect_availability((Ini,Fim),LD,LI,LA).

intersect_availability((Ini,Fim),[(Ini1,Fim1)|LD],[(Imax,Fmin)],[(Fim,Fim1)|LD]):-
		Fim1>Fim,!,
		min_max(Ini,Ini1,_,Imax),
		min_max(Fim,Fim1,Fmin,_).

intersect_availability((Ini,Fim),[(Ini1,Fim1)|LD],[(Imax,Fmin)|LI],LA):-
		Fim>=Fim1,!,
		min_max(Ini,Ini1,_,Imax),
		min_max(Fim,Fim1,Fmin,_),
		intersect_availability((Fim1,Fim),LD,LI,LA).


min_max(I,I1,I,I1):- I<I1,!.
min_max(I,I1,I1,I).



schedule_all_surgeries(Room,Day):-
    retractall(agenda_staff1(_,_,_)),                                                                                                       
    retractall(agenda_operation_room1(_,_,_)),
    retractall(availability(_,_,_)),                                                                                                        
    findall(_,(agenda_staff(D,Day,Agenda),assertz(agenda_staff1(D,Day,Agenda))),_),                                                         
    agenda_operation_room(Or,Date,Agenda),assert(agenda_operation_room1(Or,Date,Agenda)),                                                   
    findall(_,(agenda_staff1(D,Date,L),free_agenda0(L,LFA),adapt_timetable(D,Date,LFA,LFA2),assertz(availability(D,Date,LFA2))),_),         
    findall(OpCode,surgery_id(OpCode,_),LOpCode),                                                                                           

availability_all_surgeries(LOpCode,Room,Day),!.                                                                                         

availability_all_surgeries([],_,_).
availability_all_surgeries([OpCode|LOpCode],Room,Day):-
    surgery_id(OpCode,OpType),surgery(OpType,_,TSurgery,_),                                
    availability_operation(OpCode,Room,Day,LPossibilities,LDoctors),       
    schedule_first_interval(TSurgery,LPossibilities,(TinS,TfinS)),          
    retract(agenda_operation_room1(Room,Day,Agenda)),                       
    insert_agenda((TinS,TfinS,OpCode),Agenda,Agenda1),                             
    assertz(agenda_operation_room1(Room,Day,Agenda1)),                        
    insert_agenda_doctors((TinS,TfinS,OpCode),Day,LDoctors),                
    availability_all_surgeries(LOpCode,Room,Day).                           



availability_operation(OpCode,Room,Day,LPossibilities,LDoctors):-surgery_id(OpCode,OpType),surgery(OpType,_,TSurgery,_),            
    retractall(highest_ratio(_)),
    assertz(highest_ratio(0)),
    findall(Doctor,
        (assignment_surgery(OpCode,Doctor)),
        LDoctors),                                                     
    intersect_all_agendas(LDoctors,Day,LA),                 
    agenda_operation_room1(Room,Day,LAgenda),
    free_agenda0(LAgenda,LFAgRoom),
    intersect_2_agendas(LA,LFAgRoom,LIntAgDoctorsRoom),
    remove_unf_intervals(TSurgery,LIntAgDoctorsRoom,LPossibilities).                                                               


remove_unf_intervals(_,[],[]).
remove_unf_intervals(TSurgery,[(Tin,Tfin)|LA],[(Tin,Tfin)|LA1]):-DT is Tfin-Tin+1,TSurgery=<DT,!,
    remove_unf_intervals(TSurgery,LA,LA1).
remove_unf_intervals(TSurgery,[_|LA],LA1):- remove_unf_intervals(TSurgery,LA,LA1).


schedule_first_interval(TSurgery,[(Tin,_)|_],(Tin,TfinS)):-
    TfinS is Tin + TSurgery - 1.

insert_agenda((TinS,TfinS,OpCode),[],[(TinS,TfinS,OpCode)]).
insert_agenda((TinS,TfinS,OpCode),[(Tin,Tfin,OpCode1)|LA],[(TinS,TfinS,OpCode),(Tin,Tfin,OpCode1)|LA]):-TfinS<Tin,!.
insert_agenda((TinS,TfinS,OpCode),[(Tin,Tfin,OpCode1)|LA],[(Tin,Tfin,OpCode1)|LA1]):-insert_agenda((TinS,TfinS,OpCode),LA,LA1).

insert_agenda_doctors(_,_,[]).
insert_agenda_doctors((TinS,TfinS,OpCode),Day,[Doctor|LDoctors]):-
    retract(agenda_staff1(Doctor,Day,Agenda)),
    insert_agenda((TinS,TfinS,OpCode),Agenda,Agenda1),
    assert(agenda_staff1(Doctor,Day,Agenda1)),
    insert_agenda_doctors((TinS,TfinS,OpCode),Day,LDoctors).


%Used for shorter number of surgeries (<= 5)
obtain_better_sol(Room,Day,AgOpRoomBetter,LAgDoctorsBetter,TFinOp):-
	get_time(Ti),
    retractall(get_counter(_)),
    assertz(get_counter(1)),
	(obtain_better_sol1(Room,Day);true),
	retract(better_sol(Day,Room,AgOpRoomBetter,LAgDoctorsBetter,TFinOp)),
        nl, write('ROOM - '), write(Room), nl, nl,
        write('Final Result: AgOpRoomBetter='),write(AgOpRoomBetter),nl,
        write('LAgDoctorsBetter='),write(LAgDoctorsBetter),nl,
        write('TFinOp='),write(TFinOp),nl,
	get_time(Tf),
	T is Tf-Ti,
	write('Tempo de geracao da solucao:'),write(T),nl,
    get_counter(Counter),
    Counter1 is Counter - 1,
    write('Número de soluções obtidas: '), write(Counter1), nl.


obtain_better_sol1(Room,Day):-
    asserta(better_sol(Day,Room,_,_,1441)),
    findall(OpCode,surgery_id(OpCode,_),LOC),!,
    permutation(LOC,LOpCode),
    retractall(agenda_staff1(_,_,_)),
    retractall(agenda_operation_room1(_,_,_)),
    retractall(availability(_,_,_)),
    findall(_,(agenda_staff(D,Day,Agenda),assertz(agenda_staff1(D,Day,Agenda))),_),
    agenda_operation_room(Room,Day,Agenda),assert(agenda_operation_room1(Room,Day,Agenda)),
    findall(_,(agenda_staff1(D,Day,L),free_agenda0(L,LFA),adapt_timetable(D,Day,LFA,LFA2),assertz(availability(D,Day,LFA2))),_),    
    availability_all_surgeries(LOpCode,Room,Day),
    agenda_operation_room1(Room,Day,AgendaR),
		update_better_sol(Day,Room,AgendaR,LOpCode),
		fail.


%Adaptation to evaluate solutions ---> used for large number of surgeries (> 5)
book_to_evaluate(Room,Day,ListOfSurgeries,AgOpRoomBetter,LAgDoctorsBetter,TFinOp):-
		get_time(Ti),
        retractall(get_counter(_)),
        assertz(get_counter(1)),
		(book_to_evaluate1(Room,Day,ListOfSurgeries);true),
		retract(better_sol(Day,Room,AgOpRoomBetter,LAgDoctorsBetter,TFinOp)),
            %write('Final Result: AgOpRoomBetter='),write(AgOpRoomBetter),nl,
            %write('LAgDoctorsBetter='),write(LAgDoctorsBetter),nl,
            %write('TFinOp='),write(TFinOp),nl,
		get_time(Tf),
		T is Tf-Ti,
		%write('Tempo de geracao da solucao:'),write(T),nl,
        get_counter(Counter),
        Counter1 is Counter - 1.
        %write('Número de soluções obtidas: '), write(Counter1), nl.


book_to_evaluate1(Room,Day,ListOfSurgeries):-
    asserta(better_sol(Day,Room,_,_,1441)),
    retractall(agenda_staff1(_,_,_)),
    retractall(agenda_operation_room1(_,_,_)),
    retractall(availability(_,_,_)),
    findall(_,(agenda_staff(D,Day,Agenda),assertz(agenda_staff1(D,Day,Agenda))),_),
    agenda_operation_room(Room,Day,Agenda),assert(agenda_operation_room1(Room,Day,Agenda)),
    findall(_,(agenda_staff1(D,Day,L),free_agenda0(L,LFA),adapt_timetable(D,Day,LFA,LFA2),assertz(availability(D,Day,LFA2))),_),    
    availability_all_surgeries(ListOfSurgeries,Room,Day),
    agenda_operation_room1(Room,Day,AgendaR),
		update_better_sol(Day,Room,AgendaR,ListOfSurgeries),
		fail.
    
update_better_sol(Day,Room,Agenda,LOpCode):-
                better_sol(Day,Room,_,_,FinTime),
                reverse(Agenda,AgendaR),
                evaluate_final_time(AgendaR,LOpCode,FinTime1),
                get_counter(Counter),
             %write('Analysing for LOpCode='),write(LOpCode),nl,
             %write('now: FinTime1='),write(FinTime1),write(' Agenda ['),write(Counter),write('] = '),write(Agenda),nl,
             UpdatedCounter is Counter + 1,
             retract(get_counter(Counter)),
             assertz(get_counter(UpdatedCounter)),
		FinTime1<FinTime,
             %write('best solution updated'),nl,
                retract(better_sol(_,_,_,_,_)),
                findall(Doctor,assignment_surgery(_,Doctor),LDoctors1),
                remove_equals(LDoctors1,LDoctors),
                list_doctors_agenda(Day,LDoctors,LDAgendas),
		asserta(better_sol(Day,Room,Agenda,LDAgendas,FinTime1)).

evaluate_final_time([],_,1441).
evaluate_final_time([(_,Tfin,OpCode)|_],LOpCode,Tfin):-member(OpCode,LOpCode),!.
evaluate_final_time([_|AgR],LOpCode,Tfin):-evaluate_final_time(AgR,LOpCode,Tfin).

list_doctors_agenda(_,[],[]).
list_doctors_agenda(Day,[D|LD],[(D,AgD)|LAgD]):-agenda_staff1(D,Day,AgD),list_doctors_agenda(Day,LD,LAgD).

remove_equals([],[]).
remove_equals([X|L],L1):-member(X,L),!,remove_equals(L,L1).
remove_equals([X|L],[X|L1]):-remove_equals(L,L1).

