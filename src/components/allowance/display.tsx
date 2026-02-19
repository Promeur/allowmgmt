import { useUser } from "@/context/UserContext";

import { useEffect, useState } from "react";
import { Card, CardBody } from "@heroui/card";
// import { Button } from "@heroui/button";
// import ListOfPurchases from "../tables/listofpurchases";
import AddAllowance from "../buttons/addallowance";
import ShowSavingsList from "../buttons/showsavingslist";
// import NewPurchase from "../buttons/newpurchase";

import { apiFetch } from "@/api/api";

// import { div } from "framer-motion/client";

type Allowance = {
  id: number;
  user_id: number;
  name: string;
  allowance: number;
};

export default function Allowance(
    { 
        // user_id, 
        id, 
        refreshKey 
    }: { 
        // user_id: number, 
        id: number,
        refreshKey: number
    } 
){

    // const [users, setUsers] = useState([]);
    const { user } = useUser();
    const [allowance, setAllowance] = useState<Allowance | null>(null);

    if (!user) {
        return <p>Please log in</p>;
    }

    // const loadAllowance = () => {
    //     fetch(`http://localhost:8080/api/allowance/${user.id}/${id}`)
    //         .then(res => res.json())
    //         .then(data => setAllowance(data))
    //         .catch(err => console.error(err));
    // }

    const loadAllowance = async () => {
        try {
            const data = await apiFetch<Allowance>(
            `/allowance/${user.id}/${id}`
            );
            setAllowance(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if(!user) return;
        loadAllowance();
    }, [user?.id, id, refreshKey]);

    if (!allowance) {
        return <p>Loading...</p>;
    }

    return (

        <>

        <div className="p-6">

            <h1 className="text-2xl font-bold mb-4">{allowance.name}</h1>

            {/* <div className="grid gap-4"> */}

                {/* {users.map((u) =>( */}
                    <div className="flex gap-4">
                        <Card className="p-4 flex-1">
                            <CardBody>
                                <div className="text-center">
                                    <p className="font-medium">{allowance.allowance}</p>
                                </div>
                            </CardBody>
                        </Card>
                        
                        
                    </div>
                    <div className="flex justify-center gap-4 mt-4">
                        <AddAllowance user_id={user.id} id={id} onUpdated={loadAllowance} />
                        <ShowSavingsList userId={user.id} onUpdated={loadAllowance} />
                    </div>
                {/* ))} */}
                    

            {/* </div> */}

        </div>
        {/* <div className=""> */}
          
          {/* <span className="p-4"> */}
            {/* <Button>New Purchase</Button> */}
            {/* <NewPurchase user_id={1} allowance_id={1} onUpdated={loadAllowance}/> */}
          {/* </span> */}
          {/* <span className="p-4"><Button >Add Savings</Button></span> */}
          {/* <br /> */}
          
          
          
        {/* </div> */}
        {/* <div className="px-4">
          <ListOfPurchases />
        </div> */}

        </>

    );

}