
:- dynamic availability/3.
:- dynamic agenda_staff/3.
:- dynamic agenda_staff1/3.
:-dynamic agenda_operation_room/3.
:-dynamic agenda_operation_room1/3.
:-dynamic better_sol/5.
:-dynamic get_counter/1.
:-dynamic visited_surgeries/1.


agenda_staff(d001,20241028,[(720,790,m01),(1080,1140,c01)]).
agenda_staff(d002,20241028,[(850,900,m02),(901,960,m02),(1380,1440,c02)]).
agenda_staff(d003,20241028,[(720,790,m01),(910,980,m02)]).
agenda_staff(d004,20241028,[(850,900,m02),(940,980,c04)]).
agenda_staff(d005,20241028,[(490,510,m01)]).
agenda_staff(d006,20241028,[(490,510,m05)]).
agenda_staff(n001,20241028,[]).
agenda_staff(n002,20241028,[]).
agenda_staff(n003,20241028,[]).
agenda_staff(n004,20241028,[]).
agenda_staff(a001,20241028,[]).
agenda_staff(na001,20241028,[]).
agenda_staff(as001,20241028,[]).
agenda_staff(ma001,20241028,[]).


timetable(d001,20241028,(480,1200)).
timetable(d002,20241028,(500,1440)).
timetable(d003,20241028,(520,1320)).
timetable(d004,20241028,(620,1020)).
timetable(d005,20241028,(490,1400)).
timetable(d006,20241028,(490,1400)).
timetable(n001,20241028,(500,1400)).
timetable(n002,20241028,(510,1350)).
timetable(a001, 20241028, (480,1440)).
timetable(na001, 20241028, (500,1440)).
timetable(as001, 20241028, (480,1440)).
timetable(ma001, 20241028, (480,1440)).


staff(d001,doctor,orthopaedist,[so2,so3,so4]).
staff(d002,doctor,orthopaedist,[so2,so3,so4]).
staff(d003,doctor,orthopaedist,[so2,so3,so4]).
staff(d004,doctor,orthopaedist,[so2,so3,so4]).
staff(d005,doctor,orthopaedist,[so2,so3,so4]).
staff(d006,doctor,orthopaedist,[so2,so3,so4]).

staff(n001,nurse,instrumenting,[so2,so3,so4]).
staff(n002,nurse,circulating,[so2,so3,so4]).
staff(n003,nurse,instrumenting,[so2,so3,so4]).
staff(n004,nurse,circulating,[so2,so3,so4]).

staff(a001,doctor,anesthesiologist,[so2,so3,so4]).
staff(na001,nurse,anesthesiologist,[so2,so3,so4]).
staff(as001,assistant,assistant,[so2,so3,so4]).
staff(ma001,assistant,medical_action,[so2,so3,so4]).


%surgery(SurgeryType,TAnesthesia,TSurgery,TCleaning).
surgery(so2,45,60,45).
surgery(so3,45,90,45).
surgery(so4,45,75,45).

surgery_id(so100001,so2).
surgery_id(so100002,so3).
surgery_id(so100003,so4).
%surgery_id(so100004,so2).
%surgery_id(so100005,so4).
%surgery_id(so100006,so2).
%surgery_id(so100007,so3).
%surgery_id(so100008,so2).
%surgery_id(so100009,so2).
%surgery_id(so100010,so2).
%surgery_id(so100011,so4).
%surgery_id(so100012,so2).
%surgery_id(so100013,so2).


assignment_surgery(so100001,d001).  %ORTHOPAEDICS
assignment_surgery(so100001,d002).  %ORTHOPAEDICS
assignment_surgery(so100001,d003).  %ORTHOPAEDICS
assignment_surgery(so100001,a001).  %ANESTHESIOLOGIST
assignment_surgery(so100001,n001).  %NURSE
assignment_surgery(so100001,n002).  %NURSE
assignment_surgery(so100001,na001). %NURSE ANESTHESIOLOGIST
assignment_surgery(so100001,ma001). %MEDICAL ASSISTANT
assignment_surgery(so100001,as001). %ASSISTANT

assignment_surgery(so100002,d003). 
assignment_surgery(so100002,d005).  
assignment_surgery(so100002,d006).  
assignment_surgery(so100002,a001).
assignment_surgery(so100002,n003).
assignment_surgery(so100002,n004).
assignment_surgery(so100002,na001).
assignment_surgery(so100002,ma001).
assignment_surgery(so100002,as001).


assignment_surgery(so100003,d001).
assignment_surgery(so100003,d005).
assignment_surgery(so100003,d006).
assignment_surgery(so100003,a001).
assignment_surgery(so100003,n001).
assignment_surgery(so100003,n002).
assignment_surgery(so100003,na001).
assignment_surgery(so100003,ma001).
assignment_surgery(so100003,as001).
%assignment_surgery(so100004,d001).
%assignment_surgery(so100004,d002).
%assignment_surgery(so100005,d002).
%assignment_surgery(so100005,d003).
%assignment_surgery(so100006,d001).
%assignment_surgery(so100007,d003).
%assignment_surgery(so100008,d004).
%assignment_surgery(so100008,d003).
%assignment_surgery(so100009,d002).
%assignment_surgery(so100009,d004).
%assignment_surgery(so100010,d003).
%assignment_surgery(so100011,d001).
%assignment_surgery(so100012,d001).
%assignment_surgery(so100013,d004).



agenda_operation_room(or1,20241028,[(520,579,so100000),(1000,1059,so099999)]).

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
    retractall(agenda_staff1(_,_,_)),                                                                                                       %%%%%%%%%%%
    retractall(agenda_operation_room1(_,_,_)),
    retractall(availability(_,_,_)),                                                                                                        %Encontrar a disponibilidade de todos os intervenientes e introduzi-los na BC:
    findall(_,(agenda_staff(D,Day,Agenda),assertz(agenda_staff1(D,Day,Agenda))),_),                                                         %Staffs
    agenda_operation_room(Or,Date,Agenda),assert(agenda_operation_room1(Or,Date,Agenda)),                                                   %Rooms
    findall(_,(agenda_staff1(D,Date,L),free_agenda0(L,LFA),adapt_timetable(D,Date,LFA,LFA2),assertz(availability(D,Date,LFA2))),_),         %%%%%%%%%%%%
    findall(OpCode,surgery_id(OpCode,_),LOpCode),                                                                                           %Encontrar todas as cirurgias
    availability_all_surgeries(LOpCode,Room,Day),!.                                                                                         %Chamar o método availability_all_surgeries(Lista de operações, Sala, Dia).

availability_all_surgeries([],_,_).
availability_all_surgeries([OpCode|LOpCode],Room,Day):-
    surgery_id(OpCode,OpType),surgery(OpType,TAnesthesia,TSurgery,TCleaning),                                 
    availability_operation(OpCode,Room,Day,LPossibilities,LStaff),
    TotalTime is TAnesthesia + TSurgery + TCleaning,        %considerar o tempo completo da operação
    %Inserção da primeira possibilidade na sala -> alocação do bloco completo da cirurgia
    schedule_first_interval(TotalTime,LPossibilities,(TinS,TfinS)),          
    retract(agenda_operation_room1(Room,Day,Agenda)),                       
    insert_agenda((TinS,TfinS,OpCode),Agenda,Agenda1),                
    assertz(agenda_operation_room1(Room,Day,Agenda1)),

    %Alocação do bloco de cirurgia na agenda dos médicos CIRIRGIOES envolvidos
    findall(Doctor,
        (staff(Doctor,doctor,orthopaedist,_),member(Doctor,LStaff)),    %Procura dos médicos na lista de staff
        LDoctors),
    TinDoctors is TinS + TAnesthesia,
    TfinDoctors is TinDoctors + TSurgery - 1,                                           %Cálculo do tempo a alocar
    insert_agenda_doctors((TinDoctors,TfinDoctors,OpCode),Day,LDoctors),            %Inserção nas respetivas

    %Alocação do bloco de cirurgia na agenda dos enfermeiros envolvidos
    findall(Nurse,
        ((staff(Nurse, nurse, instrumenting, _); staff(Nurse, nurse, circulating, _)), member(Nurse,LStaff)),    %Procura dos médicos na lista de staff
        LNurses),
    TinDoctors is TinS + TAnesthesia,
    TfinDoctors is TinDoctors + TSurgery - 1,                                           %Cálculo do tempo a alocar
    insert_agenda_doctors((TinDoctors,TfinDoctors,OpCode),Day,LNurses),            %Inserção nas respetivas

    %Alocação do bloco de anestesia na agenda dos médicos e enfermeiros ANESTESISTAS envolvidos
    findall(Anesthesiologist,
        (staff(Anesthesiologist,_,anesthesiologist,_),member(Anesthesiologist,LStaff)),    %Procura dos médicos na lista de staff
        LAnesthesiologists),
    TfinAnesthesiologist is TinS + TAnesthesia + TSurgery - 1,                                           %Cálculo do tempo a alocar
    insert_agenda_doctors((TinS,TfinAnesthesiologist,OpCode),Day,LAnesthesiologists),     %Inserção nas respetivas

    %Alocação do bloco de manutenção na agenda dos ASSISTENTES envolvidos
    findall(Assistant,
        (staff(Assistant,assistant,_,_),member(Assistant,LStaff)),    %Procura dos médicos na lista de staff
        LAssistants),
    TfinCleaning is TfinDoctors + TCleaning,                                           %Cálculo do tempo a alocar
    insert_agenda_doctors((TfinDoctors,TfinCleaning,OpCode),Day,LAssistants),     %Inserção nas respetivas

    availability_all_surgeries(LOpCode,Room,Day).                        



availability_operation(OpCode,Room,Day,LPossibilities,LStaff):-surgery_id(OpCode,OpType),surgery(OpType,_,TSurgery,_),         
    findall(Doctor,
        (assignment_surgery(OpCode,Doctor),staff(Doctor,doctor,orthopaedist,_)),        
        LDoctors),      %Lista de todos os médicos (cirugiões) envolvidos na operação  
    findall(Nurse, 
        (assignment_surgery(OpCode, Nurse),(staff(Nurse, nurse, instrumenting, _); staff(Nurse, nurse, circulating, _))), 
        LNurses),      %Lista de todos os enfermeiros envolvidos na operação         
    append(LDoctors,LNurses,LOperationIntervenients), 

    findall(Anesthesist,
        (assignment_surgery(OpCode,Anesthesist),staff(Anesthesist,_,anesthesiologist,_)),
        LAnesthesists),     %Lista de todos os médicos e enfermeiros (anestesistas) envolvidos na operação 
    append(LOperationIntervenients, LAnesthesists, LOperationIntervenientsAndAnesthesiologists),    %Lista de todos os profissionais envolvidos
    findall(Assistant,
        (assignment_surgery(OpCode,Assistant),staff(Assistant,assistant,_,_)),
        LAssistants),     %Lista de todos os médicos (anestesistas) envolvidos na operação 

    append(LOperationIntervenientsAndAnesthesiologists,LAssistants,LStaff), 

    intersect_all_agendas(LDoctors,Day,LA),            
    agenda_operation_room1(Room,Day,LAgenda),
    free_agenda0(LAgenda,LFAgRoom),
    intersect_2_agendas(LA,LFAgRoom,LIntAgDoctorsRoom),
    remove_unf_intervals(TSurgery,LIntAgDoctorsRoom,LPossibilities).


remove_unf_intervals(_,[],[]).
remove_unf_intervals(TSurgery,[(Tin,Tfin)|LA],[(Tin,Tfin)|LA1]):-DT is Tfin-Tin+1,TSurgery=<DT,!,
    remove_unf_intervals(TSurgery,LA,LA1).
remove_unf_intervals(TSurgery,[_|LA],LA1):- remove_unf_intervals(TSurgery,LA,LA1).


schedule_first_interval(TotalSurgeryTime,[(Tin,_)|_],(Tin,TfinS)):-
    TfinS is Tin + TotalSurgeryTime - 1.

insert_agenda((TinS,TfinS,OpCode),[],[(TinS,TfinS,OpCode)]).
insert_agenda((TinS,TfinS,OpCode),[(Tin,Tfin,OpCode1)|LA],[(TinS,TfinS,OpCode),(Tin,Tfin,OpCode1)|LA]):-TfinS<Tin,!.
insert_agenda((TinS,TfinS,OpCode),[(Tin,Tfin,OpCode1)|LA],[(Tin,Tfin,OpCode1)|LA1]):-insert_agenda((TinS,TfinS,OpCode),LA,LA1).

insert_agenda_doctors(_,_,[]).
insert_agenda_doctors((TinS,TfinS,OpCode),Day,[Doctor|LDoctors]):-
    retract(agenda_staff1(Doctor,Day,Agenda)),
    insert_agenda((TinS,TfinS,OpCode),Agenda,Agenda1),
    assert(agenda_staff1(Doctor,Day,Agenda1)),
    insert_agenda_doctors((TinS,TfinS,OpCode),Day,LDoctors).



obtain_better_sol(Room,Day,AgOpRoomBetter,LAgDoctorsBetter,TFinOp):-
		get_time(Ti),
        retractall(get_counter(_)),
        assertz(get_counter(1)),
		(obtain_better_sol1(Room,Day);true),
		retract(better_sol(Day,Room,AgOpRoomBetter,LAgDoctorsBetter,TFinOp)),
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

    %WITHOUT HEURISTICS CASE---------------------
    permutation(LOC,LOpCode),
    %--------------------------------------------

    %HEURISTICS 1----------------------------------
    %write('HEURISTICS 1 - The next surgery to consider is one for the doctor that is available early'),nl,
    %write('*****************************HEURISTIC START**************************************************************'),nl,
    %write('Initial operations list: '), write(LOC),nl,
    %finishing_early_first0(Day, LOC, LOpCode),
    %write('After Heuristics 1: '), write(LOpCode),nl,
    %write('*******************************HEURISTIC END**************************************************************'),nl,
    
    %----------------------------------------------

    %HEURISTICS 2-----------------------------------
    %write('HEURISTICS 2 - The next surgery is for doctor that will need to be occupied the higher percentage of time.'),nl,
    %write('*****************************HEURISTIC START**************************************************************'),nl,
    %write('Initial operations list: '), write(LOC),nl,
    %most_occupied_first0(Day, LOC, LOpCode),
    %not_scheduled(LOC,LOpCode,NotScheduled),
    %append(LOpCode, NotScheduled, FinalList),
    %write('After Heuristics 2: '), write(FinalList),nl,!,
    %write('*******************************HEURISTIC END**************************************************************'),nl,
    %----------------------------------------------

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
    
update_better_sol(Day,Room,Agenda,LOpCode):-
                better_sol(Day,Room,_,_,FinTime),
                reverse(Agenda,AgendaR),
                evaluate_final_time(AgendaR,LOpCode,FinTime1),
                get_counter(Counter),
             write('Analysing for LOpCode='),write(LOpCode),nl,
             write('now: FinTime1='),write(FinTime1),write(' Agenda ['),write(Counter),write('] = '),write(Agenda),nl,
             UpdatedCounter is Counter + 1,
             retract(get_counter(Counter)),
             assertz(get_counter(UpdatedCounter)),
		FinTime1<FinTime,
             write('best solution updated'),nl,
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


%---------------------------------------------------------------------------------------------------------
%HEURISTICS 1
finishing_early_first0(Day, LOC, LOpCode):-
    find_free_agendas(Day),
    finishing_early_first1(Day, LOC, List),
    sort(1, @=<, List, TSurgeryOPCodes),
    maplist(second_element, TSurgeryOPCodes, LOpCode).

second_element((_, OpCode), OpCode).

finishing_early_first1(_, [], []).
finishing_early_first1(Day, [OpCode|LOC], [(FinalTime, OpCode)|Rest]):-
    assignment_surgery(OpCode, Doctor),!,
    availability(Doctor, Day, AvailabilityList),
    surgery_id(OpCode, OperationType),
    surgery(OperationType,_,TSurgery,_),
    find_first_final_time(AvailabilityList,TSurgery,FinalTime),
    write('Analysing '), write(OpCode), write(':'),nl,
    write('Assigned Doctor: '), write(Doctor), nl,
    write('Final Time: '), write(FinalTime), nl,
    finishing_early_first1(Day, LOC, Rest).

find_first_final_time([(Tin, Tfin)|_],TSurgery,FinalTime):-
    TSlot = Tfin - Tin,
    TSurgery =< TSlot,
    FinalTime is Tin + TSurgery, !.

find_first_final_time([_|Rest], TSurgery, FinalTime):-
    find_first_final_time(Rest, TSurgery, FinalTime).



%---------------------------------------------------------------------------------------------------------
%HEURISTICS 2

not_scheduled([],_,[]).
not_scheduled([H|T],LOpCode,[H|NotScheduled]):-
    \+ member(H,LOpCode),
    not_scheduled(T,LOpCode,NotScheduled).
not_scheduled([_|T],LOpCode,NotScheduled):-
    not_scheduled(T,LOpCode,NotScheduled).

most_occupied_first0(Day,LOC,LOpCode):-
    retractall(agenda_staff1(_,_,_)),                                                                                                       
    retractall(availability(_,_,_)),
    retractall(visited_surgeries(_)),
    assertz(visited_surgeries([])),
    find_free_agendas(Day),
    findall(_,(agenda_staff(D,Day,Agenda),assertz(agenda_staff1(D,Day,Agenda))),_),
    findall(Doctor,(staff(Doctor,doctor,orthopaedist,_)),LDoctors),                         %Adaptação à heurística: Considerar apenas os ortopedistas
    most_occupied_first1(Day, LDoctors, LOC, LOpCode, []).

most_occupied_first1(_,[],_,FinalResult,FinalResult):- !.

most_occupied_first1(Day, LDoctors, LOC, Result, FinalResult) :-
    get_doctors_occupation_index(Day, LDoctors, IndexDoctorsMap),
    write('----------------------------------------------------------------------------------------------------'), nl,
    sort(0, @=<, IndexDoctorsMap, SortedMap),
    write('SortedMap: '), write(SortedMap), nl,
    maplist(second_element, SortedMap, [MostOccupied | _]),
    schedule_for_most_occupied(Day, MostOccupied, OpCode), !,
    select(OpCode, LOC, RemainingOpCodes),
    write('Deleted '), write(OpCode), nl,
    visited_surgeries(VisitedSurgeries),
    append([OpCode],VisitedSurgeries,VisitedSurgeriesUpdated),
    retractall(visited_surgeries(_)), 
    assertz(visited_surgeries(VisitedSurgeriesUpdated)),
    write('Visited Operations: '), write(VisitedSurgeriesUpdated), nl,
    write('Remaining Operations: '), write(RemainingOpCodes), nl,
    Result = [OpCode | NewRest],
    most_occupied_first1(Day, LDoctors, RemainingOpCodes, NewRest, FinalResult).

most_occupied_first1(Day, LDoctors, LOC, Result, FinalResult) :-
    get_doctors_occupation_index(Day, LDoctors, IndexDoctorsMap),
    write('----------------------------------------------------------------------------------------------------'), nl,
    sort(0, @=<, IndexDoctorsMap, SortedMap),
    write('SortedMap: '), write(SortedMap), nl,
    maplist(second_element, SortedMap, [MostOccupied | _]),
    select(MostOccupied, LDoctors, RemainingDoctors),
    write('Deleted Doctor '), write(MostOccupied), write('because all his surgeries are scheduled'),nl,
    most_occupied_first1(Day, RemainingDoctors, LOC, Result, FinalResult).

schedule_for_most_occupied(Day,Doctor,OpCode):- 
    assignment_surgery(OpCode,Doctor),
    visited_surgeries(VisitedSurgeries),
    \+ member(OpCode, VisitedSurgeries),
    write('OpCode: '), write(OpCode), nl,
    surgery_id(OpCode,OperationType),
    surgery(OperationType,_,TSurgery,_),
    write('TSurgery: '), write(TSurgery), nl,
    availability(Doctor,Day,[(Tin,_)|_]),
    Tfin is Tin + TSurgery,
    write('Tin: '), write(Tin), nl,
    write('Tfin: '), write(Tfin), nl,
    agenda_staff1(Doctor,Day,L),
    write('Doctor: '), write(Doctor), nl,
    write('AgendaStaff: '), write(L), nl,
    timetable(Doctor,Day,(PreviousFin,_)),
    append_to_agenda_staff1(OpCode,Tin,Tfin,PreviousFin,L,UpdatedAgenda),
    write('UpdatedAgendaStaff: '), write(UpdatedAgenda), nl,
    retractall(agenda_staff1(Doctor,Day,_)),
    retractall(availability(Doctor,Day,_)),
    assertz(agenda_staff1(Doctor,Day,UpdatedAgenda)),
    free_agenda0(UpdatedAgenda,LFA),
    adapt_timetable(Doctor,Day,LFA,LFA2),
    write('UpdatedAvailability: '),write(LFA2),nl,
    assertz(availability(Doctor,Day,LFA2)), !.


get_doctors_occupation_index(_,[],[]).
get_doctors_occupation_index(Day,[Doctor|RestLDoctors],[(Occupation,Doctor)|Rest]):-
    timetable(Doctor, Day, (Tin, Tfin)),
    TotalTime is Tfin - Tin,
    agenda_staff1(Doctor, Day, Agenda),
    calculate_occupied_time(Agenda, OccupiedTime),
    Occupation is OccupiedTime / TotalTime,
    get_doctors_occupation_index(Day,RestLDoctors,Rest).

calculate_occupied_time([], 0).
calculate_occupied_time([(Tin, Tfin, _)|LA], OccupiedTime):-
    calculate_occupied_time(LA, OccupiedTime1),
    OccupiedTime is (Tfin - Tin) + OccupiedTime1.

append_to_agenda_staff1(OpCode, Tin, Tfin, PreviousFin, [], [(Tin, Tfin, OpCode)]) :-
    Tin > PreviousFin,
    !.
        
append_to_agenda_staff1(OpCode, Tin, Tfin, PreviousFin, [(TSin, TSfin, ExistingOpCode) | RestAgenda], [(Tin, Tfin, OpCode), (TSin, TSfin, ExistingOpCode) | RestAgenda]) :-
    Tfin =< TSin,
    Tin >= PreviousFin,
    !.
    
append_to_agenda_staff1(OpCode, Tin, Tfin, _, [(TSin,TSfin,SOpCode)|RestAgenda], [(TSin,TSfin,SOpCode)|RestUpdatedAgenda]):-
    PreviousFin1 is TSfin,
    append_to_agenda_staff1(OpCode, Tin, Tfin, PreviousFin1, RestAgenda, RestUpdatedAgenda).