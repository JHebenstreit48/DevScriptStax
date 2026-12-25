import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FilteringAndSorting = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/basics/sqlBasics/filteringAndSorting';

  return (
    <>
      <PageLayout>
        <PageTitle title="Filtering & Sorting" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FilteringAndSorting;
