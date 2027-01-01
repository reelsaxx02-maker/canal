# Guion del play quiz. (pregunta hablada, opciones, índice correcto, respuesta hablada, dato en pantalla)
import json
INTRO=["[excited] ¡Tu cuerpo contra ti! Veintidós preguntas, cinco mundos y una pregunta imposible al final.","Tienes tres vidas. Un punto por acierto. Y si las pierdes todas… sigues jugando, pero sin presumir.","¿Listo? ¡Empezamos!"]
M=[
("¿Verdad o mentira?","[excited] Mundo uno: ¿verdad o mentira? Ocho segundos.",8,[
 ("Un chicle tragado se queda siete años dentro de ti.",["VERDAD","MENTIRA"],1,"¡Mentira! Sale en unos días.","Viaja como el resto de la comida"),
 ("Por la mañana eres más alto que por la noche.",["VERDAD","MENTIRA"],0,"¡Verdad! De día, tu espalda se aplasta.","Entre 1 y 2 centímetros menos al acostarte"),
 ("Solo usas el diez por ciento de tu cerebro.",["VERDAD","MENTIRA"],1,"¡Mentira! Lo usas entero.","Aunque algunos lo disimulan muy bien"),
 ("Los gemelos idénticos tienen las mismas huellas.",["VERDAD","MENTIRA"],1,"¡Mentira! Ni ellos las comparten.","Se forman antes de nacer, cada una a su manera")]),
("Huesos","[excited] Mundo dos: ¡huesos! Siete segundos.",7,[
 ("¿Cuál es tu hueso más largo?",["EL DEL BRAZO","EL DEL MUSLO","EL DE LA ESPINILLA"],1,"¡El del muslo! Se llama fémur.","El más largo de todo tu cuerpo"),
 ("¿Dónde está tu hueso más pequeño?",["EN EL OÍDO","EN LA NARIZ","EN EL MEÑIQUE"],0,"¡En el oído! Mide tres milímetros.","Se llama estribo y te ayuda a oír"),
 ("Tienes doscientos seis huesos. ¿Cuántos están en manos y pies?",["26","56","106"],2,"¡Ciento seis! Más de la mitad.","27 en cada mano y 26 en cada pie"),
 ("Crujirte los dedos te da artritis.",["VERDAD","MENTIRA"],1,"¡Mentira! Solo molesta al de al lado.","Los estudios no han encontrado relación")]),
("La máquina","[excited] Mundo tres: la máquina. Seis segundos.",6,[
 ("¿Cuántas veces late tu corazón en un día?",["1.000","10.000","100.000"],2,"¡Cien mil! Y sin vacaciones.","Unas 70 veces cada minuto"),
 ("¿Qué pulmón es más pequeño?",["EL IZQUIERDO","EL DERECHO","SON IGUALES"],0,"¡El izquierdo! Le deja sitio al corazón.","El derecho tiene 3 partes; el izquierdo, 2"),
 ("¿Cuánta energía se come tu cerebro?",["EL 2 %","EL 20 %","EL 60 %"],1,"¡El veinte por ciento! Y pesa solo el dos.","Gasta incluso cuando no haces nada"),
 ("Si te quitan un trozo, ¿qué órgano vuelve a crecer?",["EL RIÑÓN","EL CORAZÓN","EL HÍGADO"],2,"¡El hígado! Casi entero en un año.","Por eso se puede donar un trozo en vida"),
 ("¿Cuántas veces parpadeas por minuto?",["UNAS 3","UNAS 15","UNAS 60"],1,"¡Unas quince! Y ahora estás pensando en ello.","Mirando pantallas, muchas menos")]),
("Piel, pelo y uñas","[excited] Mundo cuatro: piel, pelo y uñas. ¡Cinco segundos!",5,[
 ("¿Qué uñas crecen más rápido?",["LAS DE LAS MANOS","LAS DE LOS PIES","IGUAL"],0,"¡Las de las manos! El doble.","3,5 milímetros al mes frente a 1,6"),
 ("Si te afeitas, el pelo sale más grueso.",["VERDAD","MENTIRA"],1,"¡Mentira! Solo pincha más.","La cuchilla deja la punta plana"),
 ("¿Cuál es tu órgano más grande?",["EL HÍGADO","LA PIEL","LOS PULMONES"],1,"¡La piel! La llevas puesta.","Es un órgano, aunque no lo parezca"),
 ("¿Por qué se te arrugan los dedos en el agua?",["SE HINCHAN","SE SECAN","LO MANDAN TUS NERVIOS"],2,"¡Lo mandan tus nervios! Y así agarras mejor.","Si se corta el nervio, no se arrugan"),
 ("¿Qué te pone la piel de gallina?",["UN MÚSCULO","UNA VENA","UN HUESO"],0,"¡Un músculo diminuto en cada pelo!","Tira del pelo y lo pone de pie")]),
("Modo locura","[excited] Mundo cinco: ¡modo locura! Cuatro segundos.",4,[
 ("El picante es…",["UN SABOR","UN DOLOR","UN OLOR"],1,"¡Un dolor! Y tú, pagando por él.","Activa los sensores de quemarte"),
 ("¿Qué parte de ti no siente dolor?",["LA LENGUA","LOS DIENTES","EL CEREBRO"],2,"¡El cerebro! No tiene sensores de dolor.","Lo que te duele es lo que lo rodea"),
 ("Puedes estornudar mientras sueñas.",["CLARO","CASI IMPOSIBLE"],1,"¡Casi imposible! Tus músculos están desconectados.","Pasa en la fase de los sueños, la REM"),
 ("¿Quién parpadea menos?",["UN BEBÉ","TÚ","IGUAL"],0,"¡El bebé! Unas dos veces por minuto.","Por eso te mira tan fijo")])]
PRUEBA="¡Ojo! Encuentra el diferente."
JEFE=["[excited] Llegó la pregunta imposible. Vale doble y tienes diez segundos.","¿Qué hueso no se une a ningún otro?","¡El hioides! Está en tu garganta, y flota."]
JO=["LA RÓTULA","EL HIOIDES","LA CLAVÍCULA","EL COXIS"]; JK=1; JD="Lo sujetan músculos, y te ayuda a hablar y tragar"
FIN=["¿Cuántos puntos llevas? Mira tu rango.","Comenta tu puntuación, sin trampas. Y mándaselo a ese amigo que se cree médico."]
trozos=[INTRO+[PRUEBA]]+[[a]+[x for q in qs for x in(q[0],q[3])] for _,a,_,qs in M]+[JEFE+FIN]
if __name__=='__main__':
    json.dump({'mundos':[{'n':n,'seg':s,'q':[dict(p=q[0],op=q[1],ok=q[2],resp=q[3],dato=q[4]) for q in qs]} for n,_,s,qs in M],'jefe':{'p':JEFE[1],'resp':JEFE[2],'op':JO,'ok':JK,'dato':JD}},open('datos.json','w'),ensure_ascii=False)
    for i,t in enumerate(trozos): print(f'--- {i}  {len(" ".join(t))}\n'+' '.join(t))
    print('total',sum(len(' '.join(t)) for t in trozos), sum(len(m[3]) for m in M))
