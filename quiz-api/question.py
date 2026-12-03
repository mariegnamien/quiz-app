import sqlite3
from flask import jsonify
from jwt_utils import decode_token


class Question():
    def __init__(self, position:str, title: str, text:str, image, possibleAnswers):
        self.title = title
        self.position = position
        self.text = text
        self.image = image
        self.possibleAnswers = possibleAnswers

    def pyToJson(self):
        return {"position": self.position, 
                        "title": self.title, 
                        "text":self.text, 
                        "image":self.image,
                        "possibleAnswers": self.possibleAnswers}

    @classmethod
    def JsonToPy(cls, json):
        return cls(
            position=json.get("position"),
            title=json.get("title"),
            text=json.get("text"),
            image=json.get("image"),
            possibleAnswers=json.get("possibleAnswers", []),
        )
    
    @staticmethod
    def addQuestion(request, connection, cursor):
        auth = request.headers.get('Authorization', '')
        token = auth.replace('Bearer ', '')
        try:
            decode_token(token)
        except Exception:
            return 'Unauthorized', 401

        result = request.get_json()
        position = result.get("position")
        titre = result.get("title")
        texte = result.get("text")
        image = result.get("image")

        possibleAnswers = result.get('possibleAnswers', [])
        try:
            cursor.execute("INSERT INTO Question (position, title, text, image) VALUES (?, ?, ?, ?)", (position,titre,texte,image))

            question_id = cursor.lastrowid
            for answer in possibleAnswers:
                cursor.execute("INSERT INTO Answer (text, isCorrect, question_id) VALUES (?,?,?)", (answer.get('text'), answer.get('isCorrect'), question_id))

            connection.commit()
        except sqlite3.Error as e:
            connection.rollback()
            return jsonify({"error": str(e)}), 200

        return jsonify({"id": question_id}), 201

    @staticmethod
    def deleteAllQuestions(request, connection, cursor):
        auth = request.headers.get('Authorization', '')
        token = auth.replace('Bearer ', '')
        try:
            decode_token(token)
        except Exception:
            return 'Unauthorized', 401
        try:
            cursor.execute('DELETE FROM Answer')
            cursor.execute('DELETE FROM Question')
            connection.commit()
        except sqlite3.Error as e:
            connection.rollback()
            return jsonify({"error": str(e)}), 200

        return '', 200  
    def getQuestionById(request, connection, cursor):
        auth = request.headers.get('Authorization', '')
        token = auth.replace('Bearer ', '')
        try:
            decode_token(token)
        except Exception:
            return 'Unauthorized', 401
        