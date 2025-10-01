class DoubleLinkNode{
    constructor(song){
        this.current = song;
        this.next = null;
        this.prev = null;
    }
}

class DoubleLinkList{
    constructor(){
        this.head = null;
        this.tail = null;
        this.currentNode = null; 
    }
    add(song){
        const newNode = new DoubleLinkNode(song);

        if (!this.head){
            this.head = newNode;
            this.tail = newNode;
            this.currentNode = newNode; 
        }
        else {
            this.tail.next = newNode;    
            newNode.prev = this.tail;  
            this.tail = newNode;         
        }
    }
    nextSong(){
        if (this.currentNode && this.currentNode.next) {
            this.currentNode = this.currentNode.next;
        }
        return this.currentNode.current;
    }
    prevSong(){
        if (this.currentNode && this.currentNode.prev) {
            this.currentNode = this.currentNode.prev;
        }
        return this.currentNode.current;
    }
}

const playlist = new DoubleLinkList();

playlist.add("Shape Of You - Ed Sheeran");
playlist.add("Robbery - Juice World");
playlist.add("Fein - Travis Scott");
playlist.add("Watermelon Sugar - Harry Styles");
playlist.add("Circles - Post Malone");

function nxt(){
    const songName = document.getElementById('songName');
    songName.innerHTML = playlist.nextSong();
}

function prev(){
    const songName = document.getElementById('songName');
    songName.innerHTML = playlist.prevSong();
}