// The order of these entries is also their permanent order in the collection.
export const keepsakes=[
  {id:'bugle',x:-15,z:177,title:'矿镇的晨号',action:'吹响晨号',
    hint:'南庭花园起点向西，听听白鸽等候的晨曲。',message:'晨号越过矿镇的屋顶，巴鲁的白鸽迎着朝阳飞了起来。'},
  {id:'mine',x:-20,z:-66,title:'矿洞里的星河',action:'熄灭矿灯',
    hint:'沿生命之树西南侧的树根，找一盏小矿灯。',message:'矿灯熄灭时，岩壁也能像夜空一样。希达的飞行石曾唤醒整座矿洞。'},
  {id:'camera',x:-87,z:152,title:'父亲的底片',action:'架好老相机',
    hint:'西庭水院东南方，溪边的高地上架着一台老相机。',message:'云层散开，一座浮岛留在了底片上。巴鲁一直珍藏着父亲拍下的这张照片。'},
  {id:'stew',x:26,z:171,title:'飞艇上的晚餐',action:'打开炖锅',
    hint:'从南庭起点向东北，越过风车，寻找冒热气的锅。',message:'香气飘满了朵拉的飞艇，大家都挤到了希达掌勺的厨房门口。'},
  {id:'wind',x:88,z:71,title:'龙之巢的风向仪',action:'校准风向仪',
    hint:'东庭水院西北角，往长桥方向看，找到小小的双翼机。',message:'从两阵风之间穿过，滑翔机越过云墙，眼前终于出现了天空之城。'}
] as const

export type PuzzleId=typeof keepsakes[number]['id']
const notes=[0,2,1,2],recipe=[1,0,2]

export class Puzzle{
  stage=0
  lights=[false,true,false]
  focus=1
  elapsed=0
  feedback=''
  solved=false
  constructor(readonly id:PuzzleId,readonly title:string,readonly x:number,readonly y:number,readonly z:number,
    private collect:()=>void){}

  get pose(){
    if(this.solved)return 0
    if(this.id==='mine')return this.lights.filter(Boolean).length
    if(this.id==='camera')return Math.min(3,this.focus)
    return Math.min(3,this.stage+1)
  }
  // Leave a little over half a second to tap after entering the green band.
  get wind(){return .5-.48*Math.cos(this.elapsed*1.05)}
  get target(){return this.stage===0?.72:.29}
  get aligned(){return Math.abs(this.wind-this.target)<.145}
  get choices(){
    switch(this.id){
      case 'bugle':return ['低音','中音','高音']
      case 'stew':return ['胡萝卜','土豆','香草']
      case 'mine':return ['左晶石','中晶石','右晶石']
      case 'camera':return ['拉近','按快门','推远']
      case 'wind':return ['锁定风向']
    }
  }
  get steps(){
    const labels=this.choices
    if(this.id==='bugle')return notes.map(i=>labels[i])
    if(this.id==='stew')return recipe.map(i=>labels[i])
    return []
  }
  get hint(){
    switch(this.id){
      case 'bugle':return '照着谱子吹四个音，唤醒屋顶的白鸽。'
      case 'stew':return '按食谱依次下锅，最后用香草提味。'
      case 'mine':return '点两侧会连带切换中间的光。让三颗晶石一起亮起。'
      case 'camera':return this.focus===4?'画面清晰了，按下快门。':'调节镜头，等岛屿轮廓清晰后再按快门。'
      case 'wind':return '指针进入绿色区域时锁定两次。'
    }
  }
  press(i:number){
    if(this.solved||!Number.isInteger(i)||i<0||i>=this.choices.length)return
    this.feedback=''
    if(this.id==='wind'){
      if(!this.aligned){this.feedback='风向还没对准，等指针进入绿色区域。';return}
      this.solved=++this.stage===2
    }else if(this.id==='mine'){
      this.lights[i]=!this.lights[i]
      if(i!==1)this.lights[1]=!this.lights[1]
      this.solved=this.lights.every(Boolean)
    }else if(this.id==='camera'){
      if(i===1){
        this.solved=this.focus===4
        if(!this.solved)this.feedback='焦点还差一点，再调一调镜头。'
      }else this.focus=Math.max(0,Math.min(6,this.focus+(i===0?1:-1)))
    }else{
      const sequence=this.id==='stew'?recipe:notes
      if(i===sequence[this.stage])this.solved=++this.stage===sequence.length
      else this.feedback=(this.id==='stew'?'下一样放':'下一个音是')+this.choices[sequence[this.stage]]+'。'
    }
    if(this.solved)this.collect()
  }
}
